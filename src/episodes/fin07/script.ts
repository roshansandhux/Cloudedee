// fin07 – "The Fed Is RAISING Rates in December — Here's What It Costs YOU" – Finnomics (neon look, chunk captions,
// Finn = OFFLINE Kokoro am_michael voice from fin07 on, self-made background music, no tease).
// Facts (checked 2026-12-01):
// - FOMC meets Dec 8–9, 2026; decision Dec 9. Fed funds target range 3.75%–4.00% (FRED DFEDTARL/DFEDTARU, Nov 30 2026).
//   Prediction markets / futures price a 25 bp hike at ~94–99% (Kalshi, Polymarket, CME-based trackers, late Nov 2026) → 4.00%–4.25%.
//   It is EXPECTED, not certain – the script says "expected".
// - Why: October 2026 PCE inflation 3.8% y/y, core PCE 3.3% (highest in ~3 years) – CNBC, Nov 25 2026. Fed target = 2%.
//   The Fed already hiked in September 2026 (Edmunds via news, Oct 2026).
// - Prime rate 7.00% (Fed H.15, Nov 24 2026); prime usually = fed funds upper bound + 3 → 7.25% after a 25 bp hike.
//   Most credit-card APRs are variable and tied to prime (card agreements; CFPB).
// - Average card balance $6,678 per cardholder (TransUnion Q3 2026, via CNBC/Axios). Average card APR 19.49% (Curinos via Experian, Nov 2026).
// - 30-yr fixed mortgage averaged 7.21% (Freddie Mac PMMS, Nov 25 2026). Mortgage rates follow 10-yr Treasury yields, not the Fed 1:1.
// - New-car loan APR averaged 7.3% in Oct 2026 (Edmunds). HELOCs are usually variable, tied to prime.
// - Maths (python, standard amortisation):
//   card: $6,678 × 0.25% = $16.70/yr = $1.39/mo extra; interest already ≈ $1,302/yr ($108/mo) at 19.49%.
//   paying $200/mo: 49 months, ≈ $3,025 interest (19.49%) vs ≈ $3,090 (19.74%).
//   ARM example: $300,000 left, 25 yrs, 6.50% → 6.75% = $2,026 → $2,073/mo (+$47).
//   new buyer example: $400,000, 30 yrs, 7.21% → 7.46% (IF mortgage rates rose 0.25) = $2,718 → $2,786/mo (+$68; ≈ $24,500 over 30 yrs).
//   car: $35,000, 60 months, 7.30% → 7.55% = +$4.15/mo, ≈ $249 total. Savings: $5,000 × 0.25% = +$12.50/yr.
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

// 1 – Cold open: snowy holiday shopping street at night, Tyler swiping for gifts
export const sCold = [
  music('silly', {vol: 0.24}),
  wait(0.4),
  say('t701', 'tyler', 'Bro! Holiday shopping speedrun! Gift for my mom, gift for my cat, and a gift for me. From me. Because I deserve it.'),
  cue('swipe1'),
  sfx('click'),
  say('f701', 'finn', 'Tyler, you just put three hundred dollars on a credit card in four minutes.'),
  say('t702', 'tyler', 'It is fine. Future Tyler will pay for it. Future Tyler is rich.'),
  cue('swipe'),
  sfx('sting'),
  say('s701', 'swipe', 'Ho ho ho! Swipe away, my festive little friend! And guess what Santa brought me this year? A rate hike!'),
  say('t703', 'tyler', 'Wait. A what?'),
  cue('hook'),
  music('tension', {vol: 0.26}),
  say('f702', 'finn', 'On December ninth, right in the middle of holiday shopping, the Federal Reserve is expected to raise interest rates. Again.', {mood: 'determined'}),
  say('f703', 'finn', 'That hits credit cards, mortgages and car loans. So today, we do the real maths: what this hike actually costs you, and exactly what to do with your money right now.', {mood: 'determined'}),
  cue('title'),
  music('theme', {vol: 0.4}),
  sfx('whoosh'),
  beat('titleCard', 3.4),
];

// 2 – Studio: neon garage, holiday edition
export const sIntro = [
  music('silly', {vol: 0.28}),
  wait(0.3),
  say('f704', 'finn', 'Welcome to Finnomics! The garage is in full holiday mode. Lights, snow, and the moth in my piggy bank is wearing a tiny Santa hat.', {mood: 'happy'}),
  cue('moth'),
  sfx('squeak'),
  say('f705', 'finn', 'He asked for one thing this year: a balance above zero. Santa said, no promises.', {mood: 'smug'}),
  say('f706', 'finn', 'Quick reminder: this is not financial advice. I am literally fourteen, and my biggest loan is the charger I borrowed from my sister.', {mood: 'neutral'}),
  say('f707', 'finn', 'Today: what the Fed actually is, why it wants to raise rates, how that sneaks into your wallet, the maths on cards, mortgages and car loans, and a simple checklist.', {mood: 'determined'}),
  wait(0.4),
];

// 3 – What is the Fed? Winter cabin with a giant thermostat: meet Thermo
export const sFed = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f708', 'finn', 'First: who is "the Fed"? It is the Federal Reserve, America’s central bank. Think of it as the thermostat of the whole economy.', {mood: 'neutral'}),
  cue('thermo'),
  sfx('ding'),
  say('h701', 'thermo', 'That is me! Thermo. I keep the economy at a nice, cozy temperature. Not too hot. Not too cold.'),
  say('f709', 'finn', 'When prices rise too fast, the economy is running hot. Everything gets more expensive, like this cabin with the heater stuck on max.', {mood: 'worried'}),
  cue('hot'),
  sfx('rumble'),
  say('h702', 'thermo', 'And right now it is toasty in here. The Fed’s favourite inflation number, called P C E, was three point eight percent in October.'),
  say('f710', 'finn', 'Even the "core" version, which ignores food and energy, was three point three percent. The highest in about three years.', {mood: 'surprised'}),
  say('h703', 'thermo', 'My target is two percent. So I turn the dial. When I raise interest rates, borrowing gets more expensive, people spend a little less, and prices cool down.'),
  cue('dial'),
  sfx('click'),
  say('f711', 'finn', 'So a rate hike is basically the Fed opening a window in winter. Good for the house. Chilly for your wallet.', {mood: 'smug'}),
  wait(0.4),
];

// 4 – December 9: the advent calendar
export const sDate = [
  music('tension', {vol: 0.26}),
  wait(0.3),
  say('f712', 'finn', 'Here is the calendar. The Fed’s rate committee meets on December eighth and ninth. The decision lands on the ninth.', {mood: 'neutral'}),
  cue('door9'),
  sfx('pop'),
  say('h704', 'thermo', 'Behind door number nine? Not chocolate. A quarter point.'),
  say('f713', 'finn', 'Right now the Fed’s main rate sits between three point seven five and four percent. Traders are betting about ninety five percent that it goes up by a quarter of a percent.', {mood: 'neutral'}),
  cue('odds'),
  sfx('ding'),
  say('f714', 'finn', 'That would make it four to four point two five percent. It already went up once in September, too.', {mood: 'worried'}),
  say('f715', 'finn', 'Important: it is expected, not guaranteed. The Fed can surprise everyone. But this is what almost everyone is betting on.', {mood: 'determined'}),
  say('h705', 'thermo', 'A quarter point sounds tiny. Like one snowflake. But snowflakes have a way of landing on everybody.'),
  wait(0.4),
];

// 5 – How it reaches you: the toy train through a model town
export const sTrain = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f716', 'finn', 'Okay, but the Fed does not send you a bill. So how does its rate get into your wallet? Ride the rate train with me.', {mood: 'happy'}),
  cue('train'),
  sfx('whoosh'),
  say('f717', 'finn', 'Stop one: the prime rate. That is the rate banks give their best customers, and it is usually the Fed’s rate plus three. Right now: seven percent.', {mood: 'neutral'}),
  cue('stop1'),
  sfx('ding'),
  say('f718', 'finn', 'If the Fed goes up a quarter, prime goes to seven point two five. Usually the very next day.', {mood: 'neutral'}),
  say('f719', 'finn', 'Stop two: credit cards. Most card rates are variable, which means they are glued to prime. Prime goes up, your card rate goes up. Automatically.', {mood: 'worried'}),
  cue('stop2'),
  sfx('bonk'),
  say('s702', 'swipe', 'Automatically! My favourite word! No paperwork, no phone call, just a little extra for me, every single month.'),
  say('f720', 'finn', 'Stop three: home equity lines and adjustable mortgages. Also variable. They follow prime too, just a bit slower.', {mood: 'neutral'}),
  cue('stop3'),
  sfx('ding'),
  say('f721', 'finn', 'And the last stop: things with a fixed rate, like most car loans and most mortgages. Once you sign, your rate is frozen. The train cannot touch you.', {mood: 'happy'}),
  cue('stop4'),
  sfx('tada', {vol: 0.4}),
  wait(0.4),
];

// 6 – Credit card maths: the gift-wrapping station
export const sCard = [
  music('tension', {vol: 0.26}),
  wait(0.3),
  say('f722', 'finn', 'Let us do the maths. The average cardholder in America owes about six thousand six hundred seventy eight dollars on their cards.', {mood: 'neutral'}),
  cue('balance'),
  sfx('thud'),
  say('f723', 'finn', 'The average card rate is about nineteen and a half percent. So add a quarter point, and you get about nineteen point seven five.', {mood: 'neutral'}),
  say('t704', 'tyler', 'Okay, hit me. How much does the hike cost me? A thousand dollars? Do I have to sell my cat?'),
  cue('reveal'),
  sfx('drumroll'),
  wait(0.8),
  say('f724', 'finn', 'About sixteen dollars and seventy cents a year. That is one dollar and thirty nine cents a month.', {mood: 'smug'}),
  sfx('sadTrombone', {vol: 0.5}),
  say('t705', 'tyler', 'Wait, that is it? That is less than a hot chocolate! Panic over!'),
  say('f726', 'finn', 'Not so fast. Here is the part nobody talks about. At nineteen and a half percent, that same balance already costs you about one thousand three hundred dollars a year in interest.', {mood: 'determined'}),
  cue('avalanche'),
  sfx('rumble'),
  say('f727', 'finn', 'That is about one hundred eight dollars a month. Every month. For nothing. The hike is a snowflake. The interest you already pay is the avalanche.', {mood: 'worried'}),
  say('s703', 'swipe', 'Shhh! Do not tell them about the avalanche! Let them worry about the snowflake!'),
  say('f728', 'finn', 'And if you pay two hundred dollars a month, it takes about forty nine months to clear that balance, and you pay around three thousand dollars in interest. The hike adds about sixty five more.', {mood: 'neutral'}),
  cue('payoff'),
  sfx('ding'),
  say('t706', 'tyler', 'Three thousand dollars? For stuff I already bought? I could have bought three thousand dollars of more stuff!'),
  say('f729', 'finn', 'That is… the opposite of the lesson, Tyler. But yes.', {mood: 'smug'}),
  wait(0.4),
];

// 7 – Mortgages: snowy street of houses
export const sHome = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f730', 'finn', 'Now the big one: your house. And here is some good news. If you have a fixed rate mortgage, which most people in America have, your payment does not change. At all.', {mood: 'happy'}),
  cue('fixed'),
  sfx('tada', {vol: 0.4}),
  say('r701', 'ruth', 'I locked my rate in nineteen eighty six and paid that house off in two thousand and one. The Fed can raise whatever it wants, sugar. My house is not listening.'),
  say('f731', 'finn', 'But if you have an adjustable rate mortgage, an A R M, it can reset higher. Say you still owe three hundred thousand dollars with twenty five years left.', {mood: 'neutral'}),
  cue('arm'),
  sfx('click'),
  say('f732', 'finn', 'If that rate goes from six and a half to six point seven five percent, the payment goes from about two thousand twenty six dollars to about two thousand seventy three. Forty seven dollars more. Every month.', {mood: 'worried'}),
  say('f733', 'finn', 'Home equity lines work the same way. They usually follow prime, so a quarter point lands right on your statement.', {mood: 'neutral'}),
  say('f734', 'finn', 'And if you are buying a home? Plot twist. Mortgage rates do not follow the Fed one for one. They follow ten year Treasury bonds, which can move before the Fed even meets.', {mood: 'surprised'}),
  cue('twist'),
  sfx('whoosh'),
  say('f735', 'finn', 'Last week the average thirty year fixed rate was seven point two one percent. If it climbed a quarter point, a four hundred thousand dollar loan would cost about sixty eight dollars more a month.', {mood: 'neutral'}),
  say('f736', 'finn', 'Over thirty years, that is about twenty four thousand five hundred dollars. For a quarter point. That is a lot of hot chocolate.', {mood: 'worried'}),
  say('r702', 'ruth', 'Which is why you shop around, honey. Get quotes from at least three lenders. They are not all the same.'),
  wait(0.4),
];

// 8 – Car loans: winter tire shop
export const sCar = [
  music('silly', {vol: 0.28}),
  wait(0.3),
  say('t707', 'tyler', 'Okay okay. What about cars? I need snow tires. And maybe a whole new car to put them on.'),
  say('f737', 'finn', 'Car loans are usually fixed. So if you already have one, nothing changes. Your rate is frozen like that snowman.', {mood: 'happy'}),
  cue('snowman'),
  sfx('boing'),
  say('f738', 'finn', 'For a new loan, the average new car rate was about seven point three percent in October. On a thirty five thousand dollar, five year loan, a quarter point more is about four dollars a month.', {mood: 'neutral'}),
  cue('carmath'),
  sfx('ding'),
  say('f739', 'finn', 'About two hundred fifty dollars over the whole loan. Not nothing. But the price of the car matters way more than the hike.', {mood: 'determined'}),
  say('t708', 'tyler', 'So the real move is… buy a cheaper car?'),
  say('f740', 'finn', 'Tyler! You learned something! Mark the calendar!', {mood: 'happy'}),
  sfx('tada', {vol: 0.4}),
  wait(0.4),
];

// 9 – Good news: savings (ice-castle bank vault)
export const sSave = [
  music('theme', {vol: 0.34}),
  wait(0.3),
  say('f741', 'finn', 'Now, a rate hike is not all bad. There is one group of people who love it: savers.', {mood: 'happy'}),
  cue('vault'),
  sfx('sparkle'),
  say('r703', 'ruth', 'Oh, I love a rate hike. My savings account starts paying me more. It is like the bank finally remembered my birthday.'),
  say('f742', 'finn', 'High yield savings accounts and C Ds usually pay more when the Fed raises rates. A quarter point more on five thousand dollars is about twelve dollars and fifty cents extra a year.', {mood: 'neutral'}),
  cue('interest'),
  sfx('ding'),
  say('f743', 'finn', 'That is why a regular savings account paying almost nothing is a bad deal right now. Shop around. Some banks pay way more than others for the exact same thing.', {mood: 'determined'}),
  cue('moth2'),
  sfx('squeak'),
  say('f744', 'finn', 'Even my moth is excited. A quarter point more on zero dollars is… still zero. Sorry, buddy.', {mood: 'sad'}),
  say('h706', 'thermo', 'See? I am not a villain. I am just a very serious thermostat.'),
  wait(0.4),
];

// 10 – The checklist: Santa's workshop "nice list"
export const sList = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f745', 'finn', 'Okay. Here is your before December ninth checklist. Seven things. Write them down, or screenshot this.', {mood: 'determined'}),
  cue('list'),
  sfx('whoosh'),
  say('f746', 'finn', 'One. Attack your highest rate debt first. That is almost always the credit card. Every extra dollar you pay there saves you nineteen percent.', {mood: 'determined'}),
  cue('i1'),
  sfx('ding'),
  say('f747', 'finn', 'Two. Call your card company and ask for a lower rate. Just ask. Lots of people who ask nicely actually get one.', {mood: 'neutral'}),
  cue('i2'),
  sfx('ding'),
  say('f748', 'finn', 'Three. Look at a zero percent balance transfer card. Usually there is a fee of about three to five percent, so do the maths first, and pay it off before the zero percent ends.', {mood: 'neutral'}),
  cue('i3'),
  sfx('ding'),
  say('f749', 'finn', 'Four. Holiday gifts: only put on a card what you can pay off in full when the bill comes. Otherwise that sweater costs nineteen percent extra.', {mood: 'worried'}),
  cue('i4'),
  sfx('ding'),
  say('f750', 'finn', 'Five. If you have a fixed mortgage, relax. If you have an adjustable one or a home equity line, check when it resets and think about paying it down or fixing the rate.', {mood: 'neutral'}),
  cue('i5'),
  sfx('ding'),
  say('f751', 'finn', 'Six. Move your emergency fund to a high yield savings account. Let the hike pay you for once.', {mood: 'happy'}),
  cue('i6'),
  sfx('ding'),
  say('f752', 'finn', 'Seven. Be careful with any new variable rate debt, including buy now pay later plans that turn into card debt.', {mood: 'determined'}),
  cue('i7'),
  sfx('ding'),
  say('r704', 'ruth', 'And number eight, from me: the best rate is the one you never pay. Pay the card in full, every month. It drives the card companies crazy.'),
  sfx('tada', {vol: 0.4}),
  wait(0.4),
];

// 11 – Recap on the studio screen
export const sRecap = [
  music('theme', {vol: 0.34}),
  wait(0.3),
  say('f753', 'finn', 'Quick recap. The Fed is expected to raise rates by a quarter point on December ninth to fight inflation.', {mood: 'neutral'}),
  say('f754', 'finn', 'On an average card balance, the hike itself costs about a dollar forty a month. But the nineteen percent you already pay costs about a hundred and eight.', {mood: 'determined'}),
  say('f755', 'finn', 'Fixed mortgages and car loans do not change. Adjustable loans and home equity lines do. And savers finally get a little more.', {mood: 'neutral'}),
  say('f756', 'finn', 'So do not panic about the snowflake. Deal with the avalanche.', {mood: 'smug'}),
  wait(0.4),
];

// 12 – Outro: back on the snowy street, Tyler pays the card in full
export const sOutro = [
  music('silly', {vol: 0.28}),
  wait(0.3),
  say('t709', 'tyler', 'Bro. I paid my card off. In full. Mr. Swipe, you get nothing. Happy holidays.'),
  cue('paid'),
  sfx('tada', {vol: 0.5}),
  say('s704', 'swipe', 'Nothing? On Christmas? This is the worst holiday since people learned about autopay.'),
  say('f757', 'finn', 'And that is how you beat a rate hike. If this helped, hit subscribe, and send this to the friend who is about to buy a hot tub on a credit card.', {mood: 'happy'}),
  cue('sub'),
  sfx('pop'),
  wait(1.6),
];
