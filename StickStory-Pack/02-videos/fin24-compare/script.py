# fin24 "COMPARE." – version B (~10 min). Finnomics animated short film, narrated by Finn (boy voice). Speakers: finn, feed (villain), you (hero), jay (his friend).
# FACTS:
#   LendingTree overspending survey: about 1 in 3 US adults feel pressure to spend to keep up with others; about 6 in 10 Gen Z.
#   Bankrate (2023): nearly half (48 %) of social-media users have impulse-bought something they saw on social media.
#   Fed G.19 (Q3 2026): average credit-card rate on accounts assessed interest ≈ 22.4 %.
# MATHS (python, monthly compounding; 8 %/yr average investment return is an assumption, NOT guaranteed):
#   $10/day ≈ $300/month. Invested 25→65 (40 yrs) ≈ $1,047,000 (you put in $144,000). 10 yrs ≈ $54,900, 20 yrs ≈ $176,700.
#   $9,600 card at 22.4 %: first month interest ≈ $179; paying the minimum (1 % + interest, ≥ $25) ≈ 296 months ≈ 24.7 yrs, ≈ $26,400 paid.
#   Paying $400/month instead ≈ 33 months (under 3 years), ≈ $12,850 paid.   Rule of 72: at 8 % money doubles about every 9 years.
L = [
# COLD OPEN
('f01', 'finn', "This photo got four thousand likes."),
('f02', 'finn', "It took three seconds to take. It cost nineteen hundred dollars. And three years later, he is still paying for it."),
('f03', 'finn', "This is not a story about a bad guy. It's a story about a normal guy. With a phone. And a voice inside that phone."),
('s01', 'feed', "Look at them. They have more."),
('f04', 'finn', "By the end of this story, that little voice will try to take more than one million dollars from him. And the scary part? He'll say thank you."),
('f05', 'finn', "So how does a phone talk a normal person out of a million dollars? Let's find out."),
# INTRO
('f06', 'finn', "Hi, I'm Finn. I'm fourteen, I make videos about money, and this is not financial advice. It's a story. About you, maybe."),
('f07', 'finn', "And about the thing that lives in your pocket. We call it the Feed."),
# THE FEED
('f08', 'finn', "Meet our hero. Twenty four. First real job. A small apartment. A good life, honestly."),
('f09', 'finn', "Every night he does the same thing. Lies in bed. Opens the phone. And watches other people live."),
('f10', 'finn', "A beach. A new car. A party he wasn't invited to. A friend holding keys to an apartment with a view."),
('s02', 'feed', "Look at that view. What's your view? A wall?"),
('y01', 'you', "I'm doing fine... right? I mean, I'm doing fine."),
('f10b', 'finn', "Notice something? Nobody in the Feed is doing laundry. Nobody is eating cereal for dinner. Nobody's car is making that weird noise."),
('s03', 'feed', "Fine? Everyone else is doing amazing. You're behind."),
('f11', 'finn', "Here's what the Feed never tells you. You are comparing your whole messy life to everyone else's best three seconds."),
('f12', 'finn', "Your behind the scenes. Against their highlight reel. Of course you lose. That game is rigged."),
('f13', 'finn', "And it works on a lot of people. In one survey, about one in three American adults said they feel pressure to spend money to keep up with others. For Gen Z, it was about six in ten."),
('f14', 'finn', "And almost half of social media users say they've bought something on impulse, just because they saw it in their feed."),
('f15', 'finn', "So, what happens when a normal guy tries to win a rigged game? Let's watch."),
# SNEAKERS
('f16', 'finn', "It starts small. It always starts small."),
('s04', 'feed', "Those sneakers. Everyone has them. Treat yourself. You work hard."),
('f17', 'finn', "A hundred and eighty dollars. He taps buy. And for one beautiful second, his brain lights up like a pinball machine."),
('f18', 'finn', "He takes the photo. Posts it. And waits."),
('s05', 'feed', "Three likes? Only three? Wow. Maybe it's the shoes. Maybe it's you."),
('f18b', 'finn', "One like. Two. Three. Then nothing. He refreshes. Still three. He refreshes again, like that's going to help."),
('f19', 'finn', "And here's the trap. The good feeling from buying lasts about a day. The bad feeling from comparing comes right back. So you buy again."),
('f20', 'finn', "It's like eating chips to fix being hungry. It works. For about four minutes."),
# BRUNCH
('f21', 'finn', "Next, brunch. A tall stack of pancakes, perfectly lit, on a plate the size of a car tire."),
('s06', 'feed', "Don't eat it yet. Post it first. Stand on the chair. Higher."),
('f22', 'finn', "He stands on a chair in a restaurant for the right angle. The pancakes go cold. The photo looks warm."),
('f23', 'finn', "Sixty four dollars. Then fifty eight next week. Then seventy one. A brunch here, a new shirt there, a delivery when he's too tired to cook."),
('f23b', 'finn', "None of it feels big. That's the trick. Nobody goes broke on one pancake. You go broke on a thousand small yeses."),
('f24', 'finn', "Now, I want to be very clear. Pancakes are not the problem. I love pancakes. Pancakes are innocent."),
('f25', 'finn', "The problem is spending money to win a game against people who aren't even playing with you."),
('f26', 'finn', "Add it all up and he's spending about ten extra dollars a day just keeping up. That's about three hundred dollars a month. Remember that number. It comes back. Big time."),
# THE TRIP
('f27', 'finn', "Then his friend Jay posts a trip. Blue water. Sunset. Four thousand likes."),
('s07', 'feed', "Everyone's going. Everyone. Do you want to be the one who stayed home?"),
('f28', 'finn', "So he books the trip. Nineteen hundred dollars. On the credit card. Because the card says yes when the bank account says no."),
('f29', 'finn', "And the photo is perfect. Sunglasses. Sunset. Caption: living my best life."),
('f30', 'finn', "But if you pull the camera back, really far back, you see the other half of the picture. The receipt. It's very long. And it doesn't fit in the frame."),
# THE CAR
('f30b', 'finn', "And the card doesn't care about the sunset. It only cares about one thing. The balance. And the balance grows every single month, even while he's asleep."),
('f31', 'finn', "And then, the big one. The car."),
('s08', 'feed', "Red. Shiny. Lease it. Now they'll finally respect you."),
('f32', 'finn', "Four hundred and eighty nine dollars a month, plus insurance. Parked in front of a building where he can barely pay the rent."),
('f33', 'finn', "There's a name for this. Lifestyle creep. Your life slowly gets more expensive, not because you need more, but because the Feed keeps moving the finish line."),
('f34', 'finn', "And the finish line never stops moving. There is always a bigger house in the Feed. There's always a better beach. You can't win a race with no end."),
('f34b', 'finn', 'Quick question. Who is he actually trying to impress? People he scrolls past for half a second. People who, honestly, are busy scrolling past him.'),
('y02', 'you', "It's fine. I'll pay it off next month. Probably."),
# 3 A.M.
('f35', 'finn', "Three years later. Three a.m. He can't sleep. And on the blanket, there's an envelope."),
('f36', 'finn', "Card balance: nine thousand six hundred dollars. Minimum payment: two hundred and forty."),
('s09', 'feed', "Keep up. Pay the minimum. And whatever you do, don't let them see."),
('f37', 'finn', "So let's do the math the Feed doesn't want you to see. The average credit card interest rate right now is around twenty two percent a year."),
('f38', 'finn', "On nine thousand six hundred dollars, that's about a hundred and eighty dollars a month. Just in interest. For a trip that's already over and shoes that already have mud on them."),
('f39', 'finn', "And if he only ever pays the minimum? It would take him almost twenty five years to pay it off. And he'd pay about twenty six thousand dollars in total."),
('f40', 'finn', "Twenty six thousand dollars. For about nine thousand dollars of stuff. That trip photo might be the most expensive photo he'll ever take."),
('f41', 'finn', "The likes lasted a day. The payments last years. And that's not even the scariest part."),
# THE TWIST
('f42', 'finn', "Because that same night, three a.m., Jay is awake too. Jay. The guy with the beach. The guy with four thousand likes."),
('j01', 'jay', "Dude, I have to tell you something. That trip? I put the whole thing on two credit cards. I'm still paying for it."),
('y03', 'you', "Wait. You too?"),
('j02', 'jay', "Every time I saw your sneakers, I bought more stuff. I thought you were doing great."),
('f43', 'finn', "And there it is. The twist. Jay has a Feed too. It whispers the exact same words. You're behind. They have more."),
('f44', 'finn', "Behind every perfect post, there's someone lying awake, comparing too. Look at all those windows. Every one of them thinks everyone else is winning."),
('f45', 'finn', "Nobody posts their card statement. Nobody posts the three a.m. part. So everybody thinks they're the only one losing."),
('s10', 'feed', "Don't listen to him. Look at them. Look at them!"),
# THE FLIP
('f45b', 'finn', "Think about it. He was trying to keep up with Jay. Jay was trying to keep up with him. Two guys, running in circles, chasing each other's photos, both falling behind."),
('f46', 'finn', "So our hero does the bravest thing you can do with a phone."),
('f47', 'finn', "He flips the camera."),
('f48', 'finn', "And for the first time in three years, he compares himself to only one person. Himself. Last year."),
('y04', 'you', "Okay. Day one. Let's fix this."),
# THE MOVES
('f49', 'finn', "Here's what he did. Five moves. Simple. Not easy. But simple."),
('f50', 'finn', "Move one. Flip the camera. The only fair comparison is you versus last year you. Less debt than last year? You're winning. Even if nobody likes the post."),
('f51', 'finn', "Move two. Mute the accounts that make you want to buy things. You don't have to hate them. You just don't have to watch them every night in bed."),
('f52', 'finn', "Move three. The forty eight hour rule. See something you want? Wait two days. If you still want it, and you can pay cash, go for it. Most of the time, the want just... leaves."),
('f53', 'finn', "Move four. Pay yourself first. Set up an automatic transfer on payday, before the Feed gets a vote. You can't spend what you never see."),
('f54', 'finn', "Move five. Be rich in private. Spend big on the things you actually love, and cut the things you only buy to post."),
('f54b', 'finn', 'Want the expensive coffee every day because it makes you happy? Great. Keep it. Just stop buying stuff whose main job is getting likes.'),
('f55', 'finn', "So he returns the sneakers he never wore. Gives back the car. Takes the bus. Makes pancakes at home for about four dollars. And honestly? They taste better warm."),
('f56', 'finn', "He pays four hundred dollars a month at the card instead of the minimum. And in under three years, it's gone. Zero."),
('s11', 'feed', "Wait. Where are you going? Look at them! Look at them..."),
# THE MATH
('f57', 'finn', "And remember that three hundred dollars a month he was spending to keep up? Here's where it comes back. Big time."),
('f58', 'finn', "If he invests that same three hundred dollars a month instead, and the market grows around eight percent a year on average, which is not guaranteed, here is what happens."),
('f59', 'finn', "After ten years, about fifty five thousand dollars. After twenty years, about a hundred and seventy seven thousand."),
('f60', 'finn', "And from age twenty five to sixty five, that's forty years, it grows to more than one million dollars."),
('f61', 'finn', "He only put in a hundred and forty four thousand. The rest is compound growth. Money making money while he sleeps. Way better than lying awake at three a.m."),
('f61b', 'finn', "Ten dollars a day sounds like nothing. But in his twenties, those ten dollars are like little seeds. Plant them, and they grow into a whole forest by the time he's old."),
('f62', 'finn', "So the Instagram life doesn't cost ten dollars a day. It costs about a million dollars. Slowly. Politely. One post at a time."),
# ENOUGH
('f63', 'finn', "One year later. Sunset. A park bench. Our hero and Jay. No phones out. Just laughing."),
('f64', 'finn', "The Feed is still there. It always will be. But now it's tiny. About the size of a pocket."),
('s12', 'feed', "Psst. They have more..."),
('y05', 'you', "Good for them."),
('f65', 'finn', "Maybe they do have more. But he has enough. And enough is a number you get to choose. Not the Feed."),
('f66', 'finn', "So next time you're lying in bed, scrolling, and that little voice says you're behind, remember. Their highlight reel. Your real life."),
('f66b', 'finn', "And if you ever want to compare with someone, compare with yourself last year. That's the only race where you can always win."),
('f67', 'finn', "Flip the camera. If this story helped, subscribe to Finnomics. And go eat some warm pancakes. See you next time."),
]
