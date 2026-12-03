# fin17 – "Who Really Owns the US National Debt? (It's Not China)" (Finnomics, StickStory documentary format, ~10.5 min, no captions)
# vidIQ title scores (2026-12-03): "Who Really Owns the US National Debt? (It's Not China)" 97 · "Who Owns America's $40 TRILLION Debt?" 95 ·
#   "Who Does America Actually Owe $40 TRILLION To?" 95 · "Why America Owes $40 TRILLION (And Who It Owes)" 88.
# Fictional characters only (Tyler, Ruth, Swipe, Bondie the Treasury bond). Numbers are "about" where sources differ / dates differ.
# SOURCES (research 2026-12-03)
# Treasury FiscalData "Debt to the Penny" Dec 1 2026: total public debt $40,849,591,170,710 (≈ $40.85T); held by the public ≈ $32.95T (≈ 81%),
#   intragovernmental ≈ $7.82T (≈ 19%), Nov 25 2026. Trust funds (Social Security biggest single holder ≈ $2.6T) hold nearly all intragovernmental debt.
# Federal Reserve (SOMA): ≈ $4.4–4.6T of Treasuries (Sept 2026 ≈ $4.6T), peak ≈ $5.8T in 2022.
# Treasury TIC Table 5 (Sept 2026): Japan $1,063.1B, United Kingdom $985.8B, mainland China $563.9B; China lowest since 2008 (July 2026 $618B).
#   Foreign total ≈ $9.3T (≈ 28% of debt held by the public; ≈ 23% of total). CRS RS22331: TIC counts where securities are held (custody), not owner nationality.
#   Foreign share of publicly held debt ≈ half around 2008 (CRS history).
# Treasury Bulletin ownership (Mar 2026): mutual funds $5.12T, banks $2.17T, state & local governments $1.64T, pension funds $1.18T, insurers $0.60T.
# CBO Monthly Budget Review FY2026: net interest ≈ $1.143T (+11%), above defense (by ≈ $225B) and Medicare (by ≈ $73B); deficit ≈ $1.99T.
# Debt limit $41.1T (raised by $5T in July 2025). Moody's cut the US from Aaa to Aa1 in May 2025 (S&P 2011, Fitch 2023 earlier).
# History: ≈ $75M in 1790 (war debts); $1T 1981; $10T 2008; $20T 2017; $30T 2022; $40T 2026. US population ≈ 343M, households ≈ 132M.
# MATHS (python): per person ≈ $119,100; per household ≈ $309,000; interest ≈ $3.13B/day ≈ $36,000/second; $1/second → ≈ 1.29 million years;
#   stack of $100 bills (0.109 mm) ≈ 44,500 km ≈ 1.1× around the Earth. China ≈ 1.4% of total, Japan ≈ 2.6%; US-held ≈ 77% of total.
#   Other domestic holders (households, hedge funds, companies, savings bonds…) ≈ $8.4T (remainder, rough). Deficit ≈ $5.5B/day.
L = [
# ---- open
('f801','finn',"Meet Tyler. Last month he borrowed twenty dollars from his mom, fifty from his best friend, and ten from his own piggy bank. He wrote an I O U for every single one."),
('t801','tyler',"I'm basically a small country now. I have debt, I have paperwork, and I have no idea who I owe the most."),
('f802','finn',"Funny thing is, America has the same problem. Just bigger. The United States government owes almost forty one trillion dollars."),
('r801','ruth',"And every time I ask someone who it owes all that money to, they say the same thing. China."),
('f803','finn',"But that's not true. China owns less than two cents of every dollar. So who really owns the US national debt? Today we follow the money, step by step."),
('b801','bondie',"And I'm Bondie, a United States Treasury bond. I'm basically a very fancy I O U. With a seal. And excellent posture."),
# ---- intro
('f804','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, I'm literally fourteen. My biggest debt is two dollars to my sister. She charges interest in chores."),
('f805','finn',"Today: how big forty trillion really is, how a country borrows money, the surprising part where America owes itself, the Federal Reserve, the foreign countries, the real winners, the huge interest bill, and what all of this means for your wallet."),
('f806','finn',"Let's go find out who's holding all those I O Us."),
# ---- ch1: how big is it
('f807','finn',"Chapter one: how big is forty trillion dollars? On December first, twenty twenty six, the official number was about forty point eight five trillion dollars."),
('f808','finn',"That number is so big your brain just turns it into the word big. So let's make it smaller. Split it between every person in America, babies included, and everyone gets a bill for about one hundred nineteen thousand dollars."),
('t802','tyler',"A hundred and nineteen thousand?! I just found out I owe money and I didn't even buy anything."),
('f809','finn',"Per household, that's about three hundred nine thousand dollars. More than a lot of houses cost."),
('f810','finn',"Now imagine stacking it in hundred dollar bills. The stack would be about forty four thousand kilometers tall. That's longer than the whole way around the Earth."),
('r802','ruth',"And if you paid it back one dollar every second, day and night, no weekends, you'd finish in about one point three million years."),
('t803','tyler',"Okay, so I'm not paying it back with my allowance. Got it."),
# ---- ch2: how a country borrows
('f811','finn',"Chapter two: how does a country even borrow money? It's simple. The government spends more than it collects in taxes. In twenty twenty six, the gap, called the deficit, was about two trillion dollars."),
('f812','finn',"That's about five and a half billion dollars every single day. To cover the gap, the US Treasury sells I O Us to anyone who wants them. And that's where Bondie comes in."),
('b802','bondie',"You give the government money today. The government promises to pay you back later, plus interest. That's it. That's my whole personality."),
('f813','finn',"There are three main kinds. Treasury bills, for one year or less. Treasury notes, for two to ten years. And Treasury bonds, for twenty or thirty years. Together, people just call them Treasuries."),
('b803','bondie',"Bills are my little cousins. Notes are my siblings. I'm the oldest. Thirty years. I've seen things."),
('f814','finn',"The Treasury sells them at auctions, all year long. Big banks, funds and even regular people can buy them. Whoever owns these I O Us, owns a piece of the national debt."),
('t804','tyler',"So the debt isn't one giant loan from one giant guy. It's millions of little I O Us owned by everybody?"),
('f815','finn',"Exactly. So the real question is: who's holding all those I O Us? Let's cut the pie."),
# ---- ch3: America owes itself
('f816','finn',"Chapter three: the plot twist. Almost one fifth of the debt, about seven point eight trillion dollars, is owed by the government to itself."),
('t805','tyler',"Wait. How do you owe money to yourself? That's like me owing ten bucks to my own piggy bank. Which, honestly, I do."),
('f817','finn',"Kind of exactly like that! Programs like Social Security collect money from paychecks. When they collect more than they need right now, the extra is lent to the Treasury, in exchange for special I O Us."),
('f818','finn',"These are called trust funds. The Social Security trust fund is the biggest single one, with about two point six trillion dollars. Military and government worker retirement funds hold big chunks too."),
('r803','ruth',"So part of the debt is basically my Social Security, sitting in a drawer, waiting for me. I'd like it to hurry up a little."),
('f819','finn',"This part is called intragovernmental debt. The other four fifths, about thirty three trillion dollars, is held by the public. That means anyone outside the government. Let's meet them."),
# ---- ch4: the Fed
('f820','finn',"Chapter four: the Federal Reserve. The Fed is America's central bank. It's the one that sets interest rates. And it owns about four and a half trillion dollars of Treasuries."),
('b804','bondie',"The Fed is my favorite customer. Quiet. Reliable. Never asks me how I'm feeling."),
('f821','finn',"In bad times, like twenty twenty, the Fed bought huge amounts of Treasuries to keep money flowing and interest rates low. At the peak in twenty twenty two, it held about five point eight trillion."),
('t806','tyler',"Wait, so the government borrows money, and the bank that makes the money buys the I O Us? That sounds like a magic trick."),
('f822','finn',"It's complicated, and economists argue about it a lot. Since twenty twenty two, the Fed has been slowly shrinking that pile, letting bonds expire without buying new ones."),
('r804','ruth',"Like me cleaning out my freezer. Slowly. With a lot of mystery containers."),
# ---- ch5: foreign countries
('f823','finn',"Chapter five: the foreign countries. Here's the part everybody gets wrong. All foreign holders together own about nine point three trillion dollars. That's less than a third of the debt held by the public."),
('f824','finn',"And number one is not China. It's Japan, with about one point oh six trillion dollars. Number two is the United Kingdom, with almost one trillion."),
('t807','tyler',"The UK? Like, tea and the king and double decker buses? They're number two?"),
('f825','finn',"Kind of! But there's a catch. The official numbers count where the bonds are stored, not who really owns them. London is a giant money hub, so investors from all over the world keep their Treasuries there."),
('f826','finn',"Number three is China, with about five hundred sixty four billion dollars. And China's pile has been shrinking for years. In twenty twenty six, it dropped to the lowest level since two thousand eight."),
('r805','ruth',"So all those people at my bridge club who blame China? Wrong. I'm printing this chart and bringing it on Tuesday."),
('f827','finn',"Put it all together. Japan owns about two and a half percent of the total debt. China owns about one point four percent. Less than two cents of every dollar."),
('b805','bondie',"Countries like me because I'm safe. When the world gets scary, everyone runs to me. I'm like a big warm blanket made of paper."),
('f828','finn',"And here's a trend worth watching. Around two thousand eight, foreign buyers held about half of the debt owned by the public. Today it's under a third. Foreigners still buy a lot, but America's own buyers have grown much faster."),
# ---- ch6: everyone else
('f829','finn',"Chapter six: so who owns the rest? Mostly, Americans. Here's the list."),
('f830','finn',"Mutual funds, including money market funds, own about five point one trillion. Banks own about two point two trillion. State and local governments, about one point six trillion."),
('f831','finn',"Pension funds own about one point two trillion, and insurance companies about six hundred billion. Then there's a big group of everyone else: hedge funds, companies and regular families, roughly eight trillion more."),
('t808','tyler',"Okay, but I don't own any of this. I own a bike and a really good hoodie."),
('f832','finn',"Are you sure? If your family has a retirement account, a money market fund or money in a bank, some of that is probably invested in Treasuries. A lot of regular people own a tiny piece of the national debt without knowing it."),
('r806','ruth',"I know it! I've been buying savings bonds since nineteen seventy four. Every grandchild got one on their birthday. Tyler, you got three."),
('t809','tyler',"Grandma, I thought those were fancy birthday cards. I used one as a bookmark."),
('r807','ruth',"Then you have been bookmarking the United States government, sweetie. Go find it."),
('f833','finn',"So here's the big answer. Add up the trust funds, the Fed, and all the American buyers, and Americans own about three quarters of America's debt. It's mostly a loan from Americans to their own government."),
('b806','bondie',"Surprise! Most of my owners live in America. We have barbecues together."),
# ---- ch7: how we got here
('f834','finn',"Chapter seven: how did we get here? Let's go back in time."),
('f835','finn',"In seventeen ninety, right after the Revolutionary War, the new country owed about seventy five million dollars. In nineteen eighty one, the debt crossed one trillion for the first time."),
('f836','finn',"Then it sped up. Ten trillion in two thousand eight, during the financial crisis. Twenty trillion in twenty seventeen. Thirty trillion in twenty twenty two, after the pandemic. And forty trillion in twenty twenty six."),
('t810','tyler',"Ten trillion every few years? That's like my snack budget. It also only goes up."),
('f837','finn',"Wars, tax cuts, recessions, the pandemic, and growing costs for health care and retirement. Both parties have added to it. The deficit just never really goes away."),
('r808','ruth',"In my day, a trillion was a number you only heard in astronomy class. Now it's on the evening news every night."),
# ---- ch8: the interest bill
('f838','finn',"Chapter eight: the interest bill. Remember, every I O U pays interest. And in twenty twenty six, the government's net interest bill was about one point one four trillion dollars."),
('t811','tyler',"Just the interest? Not even paying back the actual debt?"),
('f839','finn',"Just the interest. That's about three point one billion dollars a day. Around thirty six thousand dollars every second. While you watched this sentence, the interest meter ran over a hundred thousand dollars."),
('f840','finn',"In twenty twenty six, interest cost more than the whole military budget, and more than Medicare. Only Social Security costs more."),
('s801','swipe',"Interest bigger than the army? Oh, I love this customer. Can I offer the United States a premium platinum card?"),
('r809','ruth',"Absolutely not. That country needs a budget, not another card."),
('f841','finn',"Why did it jump? A few years ago, the government borrowed at super low rates. Now old I O Us are expiring and being replaced with new ones at higher rates. Same debt, bigger interest bill."),
('b807','bondie',"When my old friends retire, the new bonds come in asking for twice the interest. Kids these days."),
# ---- ch9: is it like a credit card?
('f842','finn',"Chapter nine: is this like a credit card? Kind of. But also, not really. Let's compare."),
('f843','finn',"Difference one: the US borrows in its own currency, dollars. Difference two: a country never really dies, so it doesn't have to pay everything back. It just keeps rolling old I O Us into new ones."),
('t812','tyler',"So it's like paying my credit card with another credit card, forever?"),
('f844','finn',"That's the scary version. As long as lenders trust you and the interest stays affordable, rolling over works. The problem is when the debt grows faster than the economy."),
('f845','finn',"Right now, the debt is about the same size as the whole US economy for a year. In May twenty twenty five, Moody's became the last of the three big rating agencies to lower America's perfect triple A score."),
('r810','ruth',"Still a very good grade, sweetie. But it's no longer the gold star."),
('f846','finn',"And there's one more rule. Congress sets a limit on how much the Treasury can borrow, called the debt ceiling. Right now it's forty one point one trillion. We're only about two hundred fifty billion away. So expect that word on the news again soon."),
('s802','swipe',"A limit? Pfft. I raise limits all the time. Ask me how."),
('r811','ruth',"Nobody asked you. Out."),
# ---- ch10: what it means for you
('f847','finn',"Chapter ten: what does all this mean for YOU? Three things."),
('f848','finn',"One: interest rates. When the government borrows a lot, it can push up rates for everyone. That can make car loans, mortgages and credit cards more expensive."),
('f849','finn',"Two: future taxes and spending. Every dollar of interest is a dollar that can't go to schools, roads or anything else. Someday, someone pays for that, with higher taxes, smaller programs, or both."),
('f850','finn',"Three: it's also a tool for you. Treasuries are one of the safest places to keep money. Lots of people use Treasury bills, money market funds or savings bonds for their emergency fund."),
('r812','ruth',"Safe and boring. My two favorite words. Right after coupon and clearance."),
('t813','tyler',"So I can't fix the national debt, but I can stop making my own debt worse. And maybe find that bookmark."),
# ---- recap
('f851','finn',"Okay, quick recap. Rule one: the national debt is millions of I O Us called Treasuries, about forty point eight five trillion dollars."),
('f852','finn',"Rule two: about one fifth is owed to the government's own trust funds, like Social Security. Rule three: the Fed holds about four and a half trillion."),
('f853','finn',"Rule four: foreign holders own less than a third of the public part. Japan is number one. China is number three, with only about one point four percent of the total."),
('f854','finn',"Rule five: Americans own about three quarters of America's debt. And rule six: the real danger isn't who owns it, it's the interest bill, now over a trillion dollars a year."),
# ---- ending
('t814','tyler',"Update. I paid back my mom, I paid back my friend, and my piggy bank forgave me. I am officially debt free. Like a very small, very responsible country."),
('r813','ruth',"And I found your savings bond, Tyler. It was in your math book. Fitting."),
('f855','finn',"So who really owns the US national debt? Mostly, Americans. Retirees, banks, funds, the Fed and families. And a little bit of Japan, the UK and China."),
('f856','finn',"And my moth? He lent me one crumb last week. I wrote him an I O U. So technically, he owns all of my debt. He's the Japan of my piggy bank."),
('b808','bondie',"A crumb with interest? Smart moth. I respect him."),
('f857','finn',"If this helped you understand the national debt, hit like and subscribe to Finnomics. See you in the next one."),
]
S1 = [ # Short 1 – it's not China
('h8a0','finn',"Everyone thinks China owns America's debt. That's not even close."),
('f8a1','finn',"America owes about forty point eight five trillion dollars. So who's the biggest lender?"),
('t8a1','tyler',"Easy. China. Everybody knows that."),
('f8a2','finn',"Nope. China owns about five hundred sixty four billion. That's only about one point four percent. Japan owns more. Even the UK owns more."),
('t8a2','tyler',"Then who owns the rest?!"),
('f8a3','finn',"Americans! The government's own trust funds, like Social Security, about seven point eight trillion. The Fed, about four and a half trillion."),
('f8a4','finn',"Plus banks, mutual funds, pension funds and regular families. All together, Americans own about three quarters of it."),
('r8a1','ruth',"So it's mostly a loan from Americans to their own government, sweetie. Like borrowing from your own cookie jar."),
('t8a3','tyler',"So the scary foreign villain is… my own retirement account?"),
('r8a2','ruth',"And my savings bonds. Every birthday since nineteen seventy four."),
('ctx17','finn',"Tap the video link just below our video title on your screen to watch the full breakdown, or check our Instagram bio!"),
]
S2 = [ # Short 2 – the interest bill
('h8b0','finn',"America now spends more on interest than on its whole military. Watch this."),
('f8b1','finn',"In twenty twenty six, the government's net interest bill was about one point one four trillion dollars."),
('t8b1','tyler',"For what?! What did they buy?"),
('f8b2','finn',"Nothing new. That's just the interest on old I O Us. About three point one billion dollars a day. Around thirty six thousand every second."),
('t8b2','tyler',"Every second? I've lost like a million dollars just listening to this!"),
('f8b3','finn',"It's more than defense. More than Medicare. Only Social Security costs more."),
('s8b1','swipe',"Finally, a customer after my own heart. Minimum payments forever!"),
('r8b1','ruth',"Old loans at low rates are being replaced with new ones at higher rates. Same debt, bigger bill."),
('f8b4','finn',"Every dollar of interest is a dollar that can't go to schools or roads. So yes, it matters for your wallet too."),
('t8b3','tyler',"Lesson learned. Interest is only fun when you're the one getting it."),
('ctx17','finn',"Tap the video link just below our video title on your screen to watch the full breakdown, or check our Instagram bio!"),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', round(c / 17.0 + len(L) * 0.25), 's est', round((c / 17.0 + len(L) * 0.25)*0.93/60,1),'min real?')
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 15.5 + len(S) * 0.26 + 3.5), 's est')
