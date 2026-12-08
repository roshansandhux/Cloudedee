# fin21 – "Social Security Runs Out of Money in 2032: What It Means for You" (Finnomics, StickStory documentary format, ~10 min, NO Shorts).
# Opens straight on the hook (owner rule 2026-12-05). Calm documentary tone (owner reference: "monetary reality" channel). Fictional cast only.
# SOURCES (research 2026-12-08)
# SSA 2026 OASDI Trustees Report (released Jun 9 2026), highlights + summary (ssa.gov/oact/tr/2026, tr26summary.pdf):
#   OASI reserves depleted Q4 2032 → 78% of scheduled benefits payable (≈ 22% cut); combined OASDI depleted Q3 2034 → 83% payable, ≈ 65% by 2100;
#   2026: 71 million beneficiaries, 185 million covered workers; 2026 total cost $1,697B vs total income $1,493B; reserves $2,561B end 2025;
#   75-year actuarial deficit 4.42% of taxable payroll (3.82% a year earlier). NCPSSM: ≈ 2.6 workers per OASDI beneficiary in 2025.
# PGPF / Forbes / TheStreet (Jun 2026): date moved one year earlier (2033 → 2032); Bipartisan Policy Center: largely the 2025 tax law
#   (less income-tax revenue from taxing benefits). CBO (Feb 2026) also projects 2032, with a deeper cut (≈ 26–28%).
# SSA COLA fact sheet 2027 (Oct 14 2026): COLA 3.6%; taxable maximum $184,500 (2026) → $192,300 (2027). Payroll tax 12.4% (6.2% + 6.2%).
# SSA history: Social Security Act signed Aug 14 1935; Ida May Fuller, first monthly check $22.54 (Jan 31 1940), paid ≈ $24.75 in tax, lived to 100,
#   collected $22,888.92. SSA: 5.1 workers per beneficiary in 1960. 1983 Amendments (Greenspan Commission): full retirement age raised gradually
#   to 67, benefits partly taxed, payroll tax schedule sped up – fund was months from running short.
# ~10,000 Americans turn 65 per day (widely cited AARP/Census estimate). OASDI cost has exceeded total income since 2021 (Trustees).
# MATHS (python): 1697 − 1493 = $204B/yr ≈ $559M/day; 22,888.92 / 24.75 ≈ 925×; $2,000 × 0.78 = $1,560 (−$440/mo, −$5,280/yr);
#   6.2% × $50,000 = $3,100 (+ $3,100 employer); 2032 − 1935 = 97 yrs; 12.4% + 4.42% ≈ 16.8% (illustrative "tax-only" fix).
L = [
# ---- OPEN (hook first – no logo, no intro)
('f301','finn',"In twenty thirty two, millions of retirees in America could open their Social Security check and find about twenty two percent of it missing."),
('f302','finn',"Not because of a stock market crash. Not because of a war. Because a fund that took ninety years to build is about to run dry."),
('f303','finn',"And the people paying into that fund right now, every single payday? Probably you. Or your parents. Or the kid who makes your coffee."),
('t301','tyler',"Wait. I've been paying for Grandma's checks this whole time?"),
('f304','finn',"Kind of! And that's exactly where the problem starts. Let me show you how this money machine really works."),
# ---- INTRO
('f305','finn',"I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice. I don't even have a job. I have a moth."),
('f306','finn',"Today: what Social Security actually is, where the money goes, why the fund is shrinking, what a twenty two percent cut really looks like, how it could be fixed, and what it means for you."),
# ---- CH1 what it is
('f307','finn',"Let's start in nineteen thirty five. America is in the Great Depression. Lots of older people have no savings and no way to work."),
('f308','finn',"So the government creates Social Security. The idea is simple. While you work, you pay in. When you're old, or disabled, you get a monthly check for the rest of your life."),
('f309','finn',"The first monthly check went to a woman in Vermont named Ida May Fuller, in nineteen forty. Twenty two dollars and fifty four cents."),
('f310','finn',"She had paid about twenty five dollars in Social Security tax. Then she lived to one hundred, and collected almost twenty three thousand dollars."),
('r301','ruth',"Now that, sweetie, is what I call a return on investment. Ida was my kind of woman."),
('t302','tyler',"She paid twenty five bucks and got twenty three thousand? That's better than any app I've downloaded."),
('f311','finn',"Exactly. And that's the first clue to our mystery. The early retirees got amazing deals, because there were tons of workers paying in and very few people collecting."),
# ---- CH2 money flow
('f312','finn',"Here's how the money flows today. Look at any paycheck. Six point two percent goes to Social Security. Your boss pays another six point two. Twelve point four percent total."),
('f313','finn',"On a fifty thousand dollar salary, that's three thousand one hundred dollars from you, and another three thousand one hundred from your employer. Every year."),
('f314','finn',"Most people think that money goes into a personal savings account with their name on it. It doesn't."),
('t303','tyler',"Wait, there's no Tyler account? With my money in it? Just waiting for me?"),
('f315','finn',"Nope. Social Security is pay as you go. Today's workers pay for today's retirees. When you retire, tomorrow's workers pay for you."),
('f316','finn',"Right now, about one hundred eighty five million workers pay in, and about seventy one million people get a check. It's like one giant family dinner, where the kids pay the bill for the grandparents."),
('r302','ruth',"And the grandparents bring the casserole. Fair trade."),
# ---- CH3 the trust fund
('f317','finn',"So if it's pay as you go, what's this fund that's running out? Meet my friend."),
('j301','trusty',"Hello, dear. I'm the trust fund. Think of me as a big savings jar. When more money came in than went out, the extra was poured into me."),
('f318','finn',"For decades, there were so many workers that Social Security collected more than it paid. The extra piled up in Trusty. By the end of twenty twenty five, about two point five six trillion dollars."),
('j302','trusty',"And I don't keep cash, by the way. I hold special government bonds. Basically very official I O Us. My cousin Bondie says hi."),
('f319','finn',"But a few years ago, something flipped. Social Security started paying out more than it brings in. So now it dips into the jar every year."),
('f320','finn',"In twenty twenty six, it expects to pay out about one point seven trillion dollars, but only bring in about one point five. That's a gap of around two hundred billion dollars. About five hundred fifty million every single day."),
('j303','trusty',"I'm not panicking. I'm just watching my water level very, very closely."),
('t304','tyler',"That's me with my bank account the week before payday."),
# ---- CH4 why it's shrinking
('f321','finn',"So why is the jar draining? Three reasons. And none of them is a villain in a cape."),
('f322','finn',"Reason one. Fewer workers per retiree. In nineteen sixty, there were about five workers paying in for every person collecting. Today, it's about two point six."),
('f323','finn',"Imagine five friends splitting one pizza bill. Easy. Now imagine two and a half friends paying for the same pizza. Somebody's going to be grumpy."),
('t305','tyler',"I'm always the half friend. I just eat the crust and leave."),
('f324','finn',"Reason two. The baby boomers. A huge generation is retiring all at once, about ten thousand Americans a day hitting retirement age. Reason three. People live longer, and families have fewer kids."),
('r303','ruth',"I plan to live to a hundred, like Ida. It's my way of getting the government back for the nineteen seventies."),
('f325','finn',"And there's a fresh twist. The newest report moved the date one year earlier, from twenty thirty three to twenty thirty two. Analysts point to a twenty twenty five tax law that means less tax money flows back in from people's benefits."),
# ---- CH5 the 2032 date
('f326','finn',"So let's talk about the date. Every year, a group called the Trustees checks the math. Their twenty twenty six report says the retirement fund runs dry in late twenty thirty two."),
('j304','trusty',"Late twenty thirty two. I've marked my calendar. In pencil. Because Congress might still show up."),
('f327','finn',"Here's what most headlines get wrong. When the jar hits zero, Social Security does not go to zero. Workers are still paying in. That money still goes out."),
('f328','finn',"But by law, it can only pay what comes in. And what comes in covers about seventy eight percent of the promised benefits. So everyone's check would be cut by about twenty two percent. Automatically."),
('t306','tyler',"So it's not broke broke. It's like, phone at twenty two percent broke."),
('f329','finn',"Kind of! And if you count the disability fund too, the combined date is twenty thirty four, with about eighty three percent payable. The Congressional Budget Office is even more worried. It sees a deeper cut."),
# ---- CH6 what a cut looks like
('f330','finn',"Okay, numbers are boring until they're yours. So let's use Grandma."),
('r304','ruth',"Finally. A starring role."),
('f331','finn',"Say Grandma gets two thousand dollars a month from Social Security. A twenty two percent cut takes that down to fifteen hundred sixty dollars."),
('f332','finn',"That's four hundred forty dollars less, every month. Over five thousand dollars a year. For a lot of retirees, that's groceries, medicine, or the electric bill."),
('r305','ruth',"Four hundred and forty dollars? Sweetie, that's my pie budget for the entire bridge club season."),
('f333','finn',"And here's why it hits so hard. For many older Americans, Social Security is the biggest part of their income. Some live on almost nothing else."),
('s301','swipe',"A twenty two percent gap? Ruthie, that's what I'm for! Just put the groceries on my card, and pay me back… whenever. With interest. Lots of interest."),
('r306','ruth',"Mister Swipe, I have survived three recessions and a perm in nineteen eighty one. I will survive without you. Back in the wallet."),
# ---- CH7 history 1983
('f334','finn',"Now, this has happened before. Rewind to nineteen eighty three. Social Security was just months away from not being able to pay full checks."),
('f335','finn',"Congress panicked, formed a special commission, and passed a big fix. They slowly raised the full retirement age from sixty five to sixty seven. They started taxing some benefits. And they raised payroll taxes sooner."),
('r307','ruth',"I remember eighty three. Big hair, small savings, and everyone yelling about Social Security on the evening news."),
('f336','finn',"That fix is actually why Trusty got so full in the first place. It worked for about fifty years. But notice the pattern. Congress waited until the very last minute."),
('j305','trusty',"Politicians and deadlines. Like students and homework. Due tomorrow? Start tonight."),
('t307','tyler',"Honestly, relatable."),
# ---- CH8 the fixes
('f337','finn',"So how do you fix it this time? The Trustees say the gap over the next seventy five years equals about four point four percent of all the wages that get taxed."),
('f338','finn',"There are only a few big levers. Lever one. Raise the payroll tax. If you closed the whole gap with taxes alone, the twelve point four percent could rise toward about seventeen."),
('f339','finn',"Lever two. Raise the cap. Right now, you only pay Social Security tax on wages up to one hundred eighty four thousand five hundred dollars. Above that, nothing. That limit goes up next year, but some people want to lift it a lot more."),
('f340','finn',"Lever three. Raise the retirement age again. Lever four. Slow down benefits, usually for richer retirees. And lever five, a mix of all of them."),
('t308','tyler',"Can't they just do the one where nobody pays more and nobody gets less?"),
('f341','finn',"That lever doesn't exist, Tyler. Every fix has someone who pays. That's why it's so hard, and why politicians keep kicking the can down the road."),
('j306','trusty',"The longer they wait, the bigger the fix. Small leaks are cheap. Floods are not."),
('s302','swipe',"Or! America could just put Social Security on a credit card. Minimum payments forever! Everyone wins! Mostly me."),
('f342','finn',"Mister Swipe, please leave the federal government alone. It already has enough debt. We did a whole video on it."),
# ---- CH9 what it means by age
('f343','finn',"So what does all of this mean for you? It depends on your age."),
('f344','finn',"If you're already retired, or close to it, the most likely outcome is that Congress acts before twenty thirty two. But it's smart to know your numbers, and keep some savings outside Social Security."),
('r308','ruth',"I keep a rainy day fund, a snowy day fund, and a 'Congress forgot again' fund."),
('f345','finn',"If you're in your thirties, forties or fifties, plan for a smaller check than your statement promises. Many planners use something like seventy five to eighty percent, just to be safe."),
('f346','finn',"And if you're young, like Tyler? Social Security will almost certainly still exist when you retire. It just shouldn't be your whole plan."),
('t309','tyler',"So I need a plan B. And maybe a plan C. And a plan that isn't eating the crust."),
('f347','finn',"That's where a workplace retirement plan, like a four oh one k, or an I R A, comes in. Money you put away yourself, that actually has your name on it."),
('t310','tyler',"A real Tyler account? With my name on it? I'm emotional."),
# ---- CH10 rules
('f348','finn',"Okay. Five simple rules for your wallet."),
('f349','finn',"Rule one. Social Security is not going to zero. Even in the worst case, about seventy eight percent of checks still get paid."),
('f350','finn',"Rule two. Don't build your whole retirement on it. Treat it as the floor, not the whole house."),
('f351','finn',"Rule three. Check your own estimate. In the U S, you can make a free account on the official Social Security website and see your record."),
('f352','finn',"Rule four. Start saving early, even small amounts. Time does the heavy lifting, not you."),
('f353','finn',"Rule five. Watch Congress. The real decision about your future check is political. Every year they wait, the fix gets more expensive."),
('t311','tyler',"Rule six. Never put your retirement on Mister Swipe's card."),
('f354','finn',"Rule six, approved. Again."),
# ---- RECAP
('f355','finn',"Quick recap. Social Security is pay as you go. Today's workers pay for today's retirees."),
('f356','finn',"The extra money from good years went into a trust fund. But now it pays out more than it brings in, and the fund is shrinking."),
('f357','finn',"Fewer workers per retiree, boomers retiring, and longer lives mean the retirement fund could run dry in late twenty thirty two."),
('f358','finn',"Then checks would be cut by about twenty two percent, unless Congress acts. And every possible fix has someone who pays."),
# ---- OUTRO
('t312','tyler',"Okay. I'm opening a retirement account. I'm checking my statement. And I'm being nicer to Grandma. She's basically my employee benefit."),
('r309','ruth',"I'll take that, sweetie. Now go pay your payroll taxes. I have pie to buy."),
('j307','trusty',"Goodbye, dears. If you see Congress, tell them the jar is waiting."),
('f359','finn',"And my moth? He just started his own retirement plan. One crumb a week. He says it's more than Congress has done."),
('f360','finn',"If this helped you understand Social Security, hit like and subscribe to Finnomics. I'll see you in the next one."),
]
