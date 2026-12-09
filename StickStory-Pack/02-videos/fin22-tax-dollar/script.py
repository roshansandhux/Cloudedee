# fin22 – "Where Does Your $1 of Taxes ACTUALLY Go?" (Finnomics, StickStory documentary format, ~10 min, NO Shorts).
# Opens straight on the hook (owner rule 2026-12-05). Fictional cast only. New character: Greenie, a talking one-dollar bill.
# SOURCES (research 2026-12-09)
# US Treasury Final Monthly Treasury Statement FY2026 (Sept 2026, released Oct 16 2026) + CBO Monthly Budget Review: Summary for FY2026 (Nov 9 2026):
#   receipts $5,403B (individual income $2,846B, payroll $1,812B, corporate $381B, customs $173B); outlays $7,396B (+6%); deficit $1,992B (+12%,
#   3rd largest after 2020, 2021). Social Security ≈ $1.67T; Medicare ≈ $1.07T (net of premiums); Medicaid $723B; national defense $965B;
#   net interest (Treasury function) ≈ $1.05T, first time above $1T, ≈ $87B more than defense (DataHub / AAF / Fortune Oct 17 2026).
#   Fox News: "Washington spent $1.37 for every dollar it brought in". Veterans ≈ $400B (secondary sites: $396–416B). NASA FY2026 $24.4B (Wikipedia).
# KFF polls (2025, repeated May 2026): Americans guess foreign aid = 26% of the budget on average; actual ≈ 1% or less.
# IRS Rev. Proc. 2025-32: 2026 standard deduction single $16,100; 10% bracket to $12,400, 12% to $50,400. FICA employee 7.65% (6.2% + 1.45%).
# Mandatory spending + interest ≈ 3/4 of outlays; discretionary (yearly appropriations) ≈ 1/4 (CBO, recent years ≈ 26–27%).
# MATHS (python): 7,396B / 31,536,000 s ≈ $234,500 per second, ≈ $20.3B per day; shares of $1 spent: SS 22.6 → 23¢, Medicare 14.5 → 14¢,
#   Medicaid 9.8 → 10¢, interest 14.2 → 14¢, defense 13.0 → 13¢, rest 25.9 → 26¢ (veterans ≈ 5¢, NASA ≈ 0.3¢, foreign aid ≈ 1¢);
#   receipts shares: income 52.7 → 53¢, payroll 33.5 → 34¢, corporate 7.1 → 7¢, customs 3.2 → 3¢, other 3.5 → 3¢;
#   borrowed 1,992 / 7,396 ≈ 27¢ of every dollar spent; 7,396 / 5,403 ≈ $1.37 spent per $1 collected; interest ≈ $2.9B per day;
#   ≈ 342M people → ≈ $21,600 spent per person vs ≈ $15,800 collected; $60,000 single worker: (60,000 − 16,100) = 43,900 taxable
#   → 1,240 + 12% × 31,500 = $5,020 income tax; FICA 7.65% × 60,000 = $4,590; total ≈ $9,610 ≈ $800 a month.
L = [
# ---- OPEN (hook first – no logo, no intro)
('f401','finn',"Every single second, the United States government spends about two hundred and thirty four thousand dollars."),
('f402','finn',"Not every day. Not every hour. Every second. That's a brand new house, gone, while you blink."),
('f403','finn',"Last year it spent seven point four trillion dollars. But it only collected five point four trillion."),
('f404','finn',"So where does all that money actually go? And who is paying for the two trillion that's missing? Spoiler. Probably you."),
('t401','tyler',"Me? I'm still paying off a pair of sneakers."),
# ---- INTRO
('f405','finn',"I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice. I don't pay taxes yet. My moth doesn't either. We're both under investigation."),
('f406','finn',"Today we follow one single dollar. Where it comes from, where it goes, the slice that surprises everyone, the myth almost every American believes, and what it all means for your wallet."),
# ---- CH1 where the money comes from
('f407','finn',"First, where does the government even get five point four trillion dollars? Let's split it into one dollar."),
('f408','finn',"Fifty three cents comes from individual income tax. That's the tax on your paycheck, your side hustle, your investments."),
('f409','finn',"Thirty four cents comes from payroll taxes. That's the money taken out of every paycheck for Social Security and Medicare."),
('t402','tyler',"Okay, I have a question. Who is FICA? And why does he get paid before me?"),
('f410','finn',"FICA isn't a guy, Tyler. It's the name of the payroll tax law. Six point two percent for Social Security, one point four five percent for Medicare."),
('t403','tyler',"I've been mad at a law this whole time? I wrote him a letter."),
('f411','finn',"Then seven cents comes from corporate income taxes, about three cents from tariffs and customs, and three cents from everything else."),
('r401','ruth',"So it's mostly regular people. Corporations bring a little side salad, and everybody else brings the whole roast."),
('f412','finn',"Exactly. Almost nine out of every ten tax dollars come from people's paychecks. Clue number one."),
# ---- CH2 meet your dollar
('f413','finn',"Let's make it personal. Say you're single, and you earn sixty thousand dollars a year."),
('f414','finn',"After the standard deduction, you'd pay about five thousand and twenty dollars in federal income tax, plus about four thousand five hundred and ninety in payroll tax."),
('f415','finn',"That's around nine thousand six hundred dollars a year. About eight hundred dollars a month, sent to Washington."),
('t404','tyler',"Eight hundred a month? That's like two hundred tacos. They took my tacos."),
('f416','finn',"So let's follow one of those dollars. And to help us, I found a professional."),
('g401','greenie',"Hi! I'm Greenie. I'm a one dollar bill. I've been in eleven wallets, two washing machines, and one very scary vending machine."),
('g402','greenie',"Today I'm getting sent to the government. I've never been to Washington. Do I need a little suitcase?"),
('f417','finn',"Here's the deal, Greenie. When the government spends one dollar, you get cut into six slices. Let's see where each slice ends up."),
('f417b','finn',"Quick heads up. We're splitting the money the government spends, not just the taxes. That difference matters, and we'll find out why at the end."),
('g403','greenie',"Cut? Nobody said anything about cutting."),
# ---- CH3 Social Security
('f418','finn',"Slice number one. The biggest single slice. Twenty three cents goes to Social Security."),
('f419','finn',"That's about one point six seven trillion dollars last year, paid out as monthly checks to retirees, disabled workers, and families who lost a parent."),
('r402','ruth',"That's my slice, sweetie. And I'd like to thank everybody watching for their contribution. Very generous of you."),
('f420','finn',"We made a whole video about Social Security and why its fund is running low. For today, just remember: almost a quarter of every federal dollar goes straight back to people as checks."),
('g404','greenie',"Twenty three cents of me is going to grandmas? That's actually kind of sweet. Bye, left corner! Buy some yarn!"),
# ---- CH4 health
('f421','finn',"Slice number two is actually two slices that belong together. Health care."),
('f422','finn',"Fourteen cents goes to Medicare, the health insurance for people sixty five and older. That's about one point oh seven trillion dollars."),
('f423','finn',"And ten cents goes to Medicaid, health coverage for millions of people with low incomes, kids, and people in nursing homes. Another seven hundred and twenty three billion."),
('f424','finn',"Put them together, and health care takes about twenty four cents. That's even bigger than Social Security."),
('t405','tyler',"Wait. So the government is basically a giant hospital with an army attached?"),
('f425','finn',"Honestly, Tyler? That's not a terrible description."),
('r403','ruth',"Health care is expensive, sweetie. My knee alone has cost the taxpayers a small boat."),
('g405','greenie',"I'm already down to fifty three cents. I feel lighter. Is this what a diet feels like?"),
# ---- CH5 interest
('f426','finn',"Slice number three is the one that surprises everyone. Fourteen cents goes to interest."),
('f427','finn',"Not to roads. Not to schools. Just interest on money the government already borrowed. About one point oh five trillion dollars."),
('f428','finn',"For the first time ever, interest went over one trillion dollars in a single year. That's about two point nine billion dollars a day."),
('s401','swipe',"Ahh. Interest. My favorite slice. It doesn't build anything, it doesn't fix anything, and it comes back every single month. Beautiful."),
('f429','finn',"And here's the wild part. The government now spends more on interest than on the entire military."),
('r404','ruth',"That's what happens when you carry a balance, sweetie. I told the government in nineteen eighty two. Nobody listens to me."),
('g406','greenie',"Fourteen cents of me is going to... nobody? Just to pay for the past? That's the saddest thing I've ever heard."),
# ---- CH6 defense
('t413','tyler',"Hold on. If interest is bigger than the army, shouldn't the interest at least wear a uniform?"),
('f430','finn',"Slice number four. Thirteen cents goes to national defense. Soldiers, ships, planes, bases, and a lot of very expensive equipment."),
('f431','finn',"That's about nine hundred and sixty five billion dollars. More than the next several countries spend on their militaries combined."),
('t406','tyler',"Nine hundred and sixty five billion. And I still can't get a refund on that drone I crashed into a tree."),
('f432','finn',"Defense used to be the biggest slice of the budget. Back in the nineteen sixties, it took around half of all federal spending. Now it's thirteen cents."),
('g407','greenie',"I hope my thirteen cents gets to ride on a boat. I've always wanted to see the ocean."),
# ---- CH7 everything else
('f433','finn',"Slice number five is everything else. And it's still big. Twenty six cents."),
('f434','finn',"About five cents goes to veterans, for their health care and their benefits. Then there's food help, tax credits for working families, and pensions for retired federal workers."),
('f435','finn',"Then come the things most people think of first. Highways, airports, national parks, the FBI, the courts, scientists, weather satellites, student aid."),
('f436','finn',"And space? NASA got about twenty four billion dollars. That sounds huge. But it's only about a third of one cent."),
('t407','tyler',"A third of a cent? We're sending rockets to space with a third of a cent? Somebody give those people a raise."),
('g408','greenie',"I'm just tiny crumbs now. One crumb went to a park ranger. One crumb went to a weather balloon. I'm everywhere and nowhere."),
('r405','ruth',"That's how it feels after Christmas, sweetie. You're everywhere, and your wallet is nowhere."),
# ---- CH8 the missing 27 cents
('f436b','finn',"So the stuff people picture when they think of government, the roads and parks and science, is actually a pretty small part of each dollar. The giant slices are checks, health care, and interest."),
('f437','finn',"Now count the slices again. Twenty three, twenty four, fourteen, thirteen, twenty six. That's one whole dollar. But here's the catch."),
('f438','finn',"Taxes only paid for about seventy three cents of it. The other twenty seven cents? Borrowed."),
('f439','finn',"Last year the government spent about one dollar and thirty seven cents for every dollar it brought in. The gap was almost two trillion dollars. The third biggest deficit in American history."),
('s402','swipe',"Spend one thirty seven, earn one dollar. You know who does that? My very best customers."),
('f440','finn',"Per person, that's about twenty one thousand six hundred dollars spent for every man, woman and child in America, but only about fifteen thousand eight hundred collected."),
('t408','tyler',"So the country is doing what I did in college? Ramen money, steak lifestyle?"),
('f441','finn',"Pretty much. And remember slice number three? Every borrowed dollar today makes the interest slice bigger tomorrow. That's how a slice turns into a whole pizza."),
('g409','greenie',"Wait. If twenty seven cents of me was borrowed... then I'm not even a whole dollar. I'm a dollar on a payment plan."),
# ---- CH9 myths (game show)
('f442','finn',"Time for a game. It's called Myth or Money. Grandma, Tyler, buzzers ready."),
('f443','finn',"Myth number one. Americans think foreign aid takes about twenty six percent of the budget. That's the average guess in surveys. True or myth?"),
('t409','tyler',"True! We give away a quarter! That's why my road has a pothole the size of a hot tub!"),
('f444','finn',"Myth! Foreign aid is about one percent or less. If we cut it to zero, it wouldn't come close to fixing the gap."),
('r406','ruth',"I could've told you that, sweetie. A quarter of the budget? We'd notice. There would be parades."),
('f445','finn',"Myth number two. Congress sits down every year and votes on all seven point four trillion dollars. True or myth?"),
('r407','ruth',"Myth. Most of it runs on autopilot."),
('f446','finn',"Correct! Social Security, Medicare, Medicaid and interest mostly pay out automatically under laws already on the books. Only about a quarter is decided in the yearly budget votes."),
('t410','tyler',"So when they fight on the news about the budget, they're fighting over the side salad?"),
('f447','finn',"A very expensive side salad, but yes. The big slices only change when Congress changes the laws behind them."),
# ---- CH10 what it means for you
('f448','finn',"So what does all this mean for you? Here are five simple rules."),
('f449','finn',"Rule one. Read your pay stub. Find the federal tax, the Social Security line, and the Medicare line. It takes two minutes, and you'll never look at a paycheck the same way."),
('f450','finn',"Rule two. A tax refund is not free money. It's your own money, coming back late, with no interest. If your refund is huge every year, you could adjust your withholding with your employer."),
('t411','tyler',"Wait. My refund was MY money? I threw a party for it. I bought a cake that said thank you, government."),
('f451','finn',"Rule three. Use the accounts the tax code gives you. A workplace retirement plan or an I R A can lower your taxes today or let your money grow tax free later."),
('f452','finn',"Rule four. Don't run your life like the federal budget. The government can borrow for a very long time. You can't. If you spend one thirty seven for every dollar you earn, that's not a plan, that's a cliff."),
('s403','swipe',"Or! Hear me out. Pay your taxes with me. Low monthly payments. Forever."),
('r408','ruth',"Absolutely not. Put that card back in your pocket, Mister Swipe, before I cut you into six slices."),
('f453','finn',"Rule five. Know where your money goes, and vote like it. When someone promises to fix the budget, ask them one question. Which slice?"),
# ---- RECAP
('f454','finn',"Quick recap. The government gets most of its money from paychecks: fifty three cents income tax, thirty four cents payroll tax."),
('f455','finn',"Each dollar it spends goes like this: twenty three cents Social Security, twenty four cents health care, fourteen cents interest, thirteen cents defense, twenty six cents everything else."),
('f456','finn',"About twenty seven cents of every dollar is borrowed, and that's what keeps making the interest slice bigger."),
('f457','finn',"Foreign aid is tiny, most spending runs on autopilot, and your best move is to read your pay stub and build your own plan."),
# ---- OUTRO
('t412','tyler',"Okay. I'm reading my pay stub. I'm fixing my refund. And I'm writing FICA an apology letter."),
('r409','ruth',"And I'm making a pie chart. With actual pie. Six slices, sweetie. One is interest, and nobody gets to eat it."),
('g410','greenie',"I've been cut, borrowed, and sent to space. Best day of my life. Same time next year?"),
('f458','finn',"And my moth? He finally filed his taxes. He owes one crumb. He's appealing."),
('f459','finn',"If this helped you understand where your money goes, hit like and subscribe to Finnomics. I'll see you in the next one."),
]
