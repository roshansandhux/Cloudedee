// fin06 – "Why Americans Spent $13.1 Billion on Black Friday" – Finnomics (neon look, Finn = owner's cloned voice, chunk captions, no tease).
// Facts (checked 2026-11-29):
// - Adobe Digital Insights (reported by Reuters, Nov 28 2026): US shoppers spent a record $13.1B ONLINE on Black Friday 2026, up ~11% YoY,
//   beating Adobe's own forecast of $12.9B. Black Friday 2025 was $11.8B. Adobe tracks online sales only.
// - Adobe: household cleaning products and clothing basics saw big sales jumps over the holiday weekend (shoppers stocking up on essentials).
// - Adobe forecast: Cyber Monday 2026 ≈ $15.1B online (biggest online day). Cyber Monday 2025: $14.25B, with over $1B via Buy Now Pay Later.
// - "Black Friday" name: popularised by Philadelphia police in the 1950s–60s for post-Thanksgiving traffic chaos; the "stores go into
//   the black" explanation came later (common history, e.g. Wikipedia / History.com).
// - Maths (python): $13.1B / 86,400 s ≈ $151,600 per second; per minute ≈ $9.1M. $1,000 on a card at 22% APR paying $50/mo → 26 months,
//   ≈ $257 interest. Detergent: $27.99/146 loads ≈ 19¢ per load vs $13.99/64 loads ≈ 22¢. "Was $1,250, now $499" = 60% off; vs usual $549 = 9%.
// - Average credit-card APR on accounts paying interest ≈ 21–22% (Federal Reserve G.19). FTC Guides Against Deceptive Pricing (16 CFR 233)
//   say a "former price" must be one the item was really sold at for a reasonable time. 7% investing figures are NOT used here.
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

// 1 – Cold open: Mega Mart parking lot, 4:59 AM, Tyler camping in a tent
export const sCold = [
  music('tension', {vol: 0.26}),
  wait(0.4),
  say('t601', 'tyler', '[whispering, excited] Bro. Four fifty-nine A M. I have been in this tent since Tuesday. Today I get THE deal.'),
  say('f601', 'finn', '[sleepy] Tyler, it is freezing. What deal is worth camping in a parking lot for four days?'),
  cue('doors'),
  sfx('rumble'),
  say('t602', 'tyler', '[shouting] Doors are opening! Go go go!'),
  cue('stampede'),
  sfx('whoosh'),
  wait(1.2),
  cue('back'),
  sfx('tada', {vol: 0.4}),
  say('t603', 'tyler', '[proud, out of breath] Got it! The jumbo laundry detergent! Lavender breeze!'),
  say('f602', 'finn', '[deadpan] You camped four days… for soap.'),
  say('f603', 'finn', '[to camera, hook] Americans just spent thirteen point one billion dollars online in one day. And what were people rushing to buy? Gaming consoles, sure. But also… laundry detergent. So before Cyber Monday, here’s how to tell if that deal actually saves you money.', {mood: 'determined'}),
  cue('title'),
  music('theme', {vol: 0.4}),
  sfx('whoosh'),
  beat('titleCard', 3.4),
];

// 2 – Studio: neon garage, Black Friday edition
export const sIntro = [
  music('silly', {vol: 0.3}),
  wait(0.3),
  say('f604', 'finn', '[friendly, upbeat] Welcome to Finnomics! Today the garage is in full Black Friday mode. Even the moth in my piggy bank put up a sale sign.', {mood: 'happy'}),
  cue('moth'),
  sfx('squeak'),
  say('f605', 'finn', '[reading] Fifty percent off… nothing. Because it’s empty. Classic moth.', {mood: 'smug'}),
  say('f606', 'finn', '[quick aside] Reminder: this is not financial advice. I’m fourteen and I just watched a grown man fight a shopping cart.', {mood: 'neutral'}),
  say('f607', 'finn', '[explaining] Today: why Black Friday is so huge, the sneaky tricks stores use, and a simple checklist so you only buy deals that are actually deals.', {mood: 'determined'}),
  wait(0.4),
];

// 3 – Why is it called Black Friday? (1960s Philadelphia street, black and white)
export const sName = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f608', 'finn', '[storyteller] First, why the scary name? Picture Philadelphia, in the nineteen sixties. The day after Thanksgiving.', {mood: 'neutral'}),
  cue('traffic'),
  sfx('honk'),
  say('f609', 'finn', '[explaining] Shoppers flooded downtown, traffic jammed, and police officers who had to work extra long shifts started calling it Black Friday. Not a compliment.', {mood: 'worried'}),
  say('f610', 'finn', '[explaining] Later, stores told a happier story: it’s the day they finally go from losing money, in the red, to making money, in the black.', {mood: 'happy'}),
  cue('ledger'),
  sfx('ding', {vol: 0.5}),
  say('f611', 'finn', '[smug] Either way, the color that matters to you is the one in your bank account.', {mood: 'smug'}),
  say('t615', 'tyler', '[confused] Wait. So Black Friday was named by tired cops stuck in traffic? That’s kind of sad, bro.'),
  say('f660', 'finn', '[nodding] Very sad. Also the reason you just slept in a parking lot.', {mood: 'smug'}),
  wait(1.2),
];

// 4 – The record: $13.1 billion (giant money counter at a stadium scoreboard)
export const sRecord = [
  music('chase', {vol: 0.28}),
  wait(0.3),
  say('f612', 'finn', '[amazed] So how big was this Black Friday? According to Adobe, Americans spent about thirteen point one billion dollars online. A new record.', {mood: 'surprised'}),
  cue('counter'),
  sfx('drumroll', {vol: 0.4}),
  say('f613', 'finn', '[explaining] That’s around eleven percent more than last year, and even more than Adobe itself predicted.', {mood: 'neutral'}),
  cue('second'),
  sfx('pop'),
  say('f614', 'finn', '[amazed] Spread across one day, that’s more than one hundred fifty thousand dollars every single second.', {mood: 'surprised', loud: true}),
  say('t604', 'tyler', '[impressed] Bro, in the time you said that, people bought like three cars.'),
  say('f615', 'finn', '[explaining] And that’s just online. A lot of it happened on phones. People shopping from the couch, in bed, and yes… during Thanksgiving dinner.', {mood: 'neutral'}),
  say('u601', 'ruth', '[offscreen, stern] I saw you scrolling under the table, sugar.'),
  say('f616', 'finn', '[guilty] That was… research.', {mood: 'worried'}),
  say('f661', 'finn', '[explaining] For comparison, last Black Friday was about eleven point eight billion. The number keeps climbing, partly because prices go up, and partly because more of us shop online every year.', {mood: 'neutral'}),
  wait(1.2),
];

// 5 – Why detergent? Stocking up (Grandma Ruth's pantry)
export const sDetergent = [
  music('tender', {vol: 0.3}),
  wait(0.3),
  say('f617', 'finn', '[curious] But wait. Why would anyone rush to buy laundry detergent on the biggest shopping day of the year?', {mood: 'confused'}),
  say('u602', 'ruth', '[proud] Because smart folks stock up, sugar. Welcome to my pantry.'),
  cue('pantry'),
  sfx('creak', {vol: 0.5}),
  say('f618', 'finn', '[amazed] Grandma, you have forty rolls of paper towels.', {mood: 'surprised'}),
  say('u603', 'ruth', '[unbothered] Forty-two. And I bought every one on sale.'),
  say('f619', 'finn', '[explaining] Adobe noticed this too. Sales of household stuff, like cleaning products, jumped over the holiday weekend. People are buying things they need anyway, just cheaper.', {mood: 'neutral'}),
  say('f620', 'finn', '[explaining] And honestly? That can be one of the smartest Black Friday moves. If you were going to buy it anyway, and the price is truly lower, you win.', {mood: 'happy'}),
  cue('warn'),
  sfx('boing'),
  say('f621', 'finn', '[warning] But only if you actually use it before it expires, and you have room for it. Forty-two rolls is a lifestyle.', {mood: 'smug'}),
  say('u604', 'ruth', '[sweet] They make a lovely couch, too.'),
  wait(1.2),
];

// 6 – Trick #1: the fake "was" price (noir detective office)
export const sFake = [
  music('tension', {vol: 0.28}),
  wait(0.3),
  say('f622', 'finn', '[noir narrator voice] The case of the suspicious sticker. It said: was one thousand two hundred fifty dollars. Now four ninety-nine. Sixty percent off.', {mood: 'determined'}),
  cue('tag'),
  sfx('sting'),
  say('t605', 'tyler', '[excited] Sixty percent! That’s basically free, bro!'),
  say('f623', 'finn', '[detective] Not so fast. I checked the price history. This TV usually sells for about five forty-nine. Nobody ever paid twelve fifty.', {mood: 'smug'}),
  cue('history'),
  sfx('typing', {vol: 0.4}),
  say('f624', 'finn', '[explaining] So the real discount is about nine percent. Still a little cheaper, but not the steal the sticker screams about.', {mood: 'neutral'}),
  say('f625', 'finn', '[explaining] That big “was” number is called an anchor. It makes the new price feel tiny. The rules say a “former price” should be a real price the store actually charged, but not every seller plays fair.', {mood: 'determined'}),
  say('f626', 'finn', '[tip] So before you buy, look up the price history with a price tracker, or just compare a few stores. Thirty seconds can save you hundreds.', {mood: 'happy'}),
  wait(1.2),
];

// 7 – Trick #2: fake urgency (Tick the countdown clock, game show)
export const sTick = [
  music('chase', {vol: 0.3}),
  wait(0.3),
  say('k601', 'tick', '[fast, hyped, ticking] Hurry hurry hurry! This deal ends in nine minutes! Only two left in stock! Seventeen people are looking at this right now!'),
  cue('clock'),
  sfx('heartbeat', {vol: 0.5}),
  say('f627', 'finn', '[explaining] Meet Tick. Tick’s whole job is to make you panic. Countdown timers, “almost sold out”, “someone just bought this”.', {mood: 'worried'}),
  say('t606', 'tyler', '[sweating] My heart is beating so fast. I have to buy it. I don’t even know what it is.'),
  say('t617', 'tyler', '[nervous] Seventeen people are looking at it, bro. Seventeen! They could be anyone!'),
  say('f628', 'finn', '[explaining] When you feel rushed, your brain skips the question that matters: do I actually need this?', {mood: 'neutral'}),
  cue('pause'),
  sfx('scratch'),
  say('f629', 'finn', '[calm] Here’s the fix. Put it in your cart and walk away for a bit. If you still want it later and it fits your budget, then decide.', {mood: 'happy'}),
  say('k602', 'tick', '[panicking] Wait, you can’t just leave! The timer! The timer!'),
  say('f630', 'finn', '[smug] Funny thing about the timer. A lot of these deals come back on Cyber Monday. And again in December.', {mood: 'smug'}),
  say('k603', 'tick', '[deflating, slow] Nobody… respects… the timer.'),
  wait(1.2),
];

// 8 – Trick #3: spend-more-to-save thresholds (giant shopping-cart obstacle course)
export const sThreshold = [
  music('silly', {vol: 0.3}),
  wait(0.3),
  say('f631', 'finn', '[explaining] Trick number three: “Spend one hundred dollars, get twenty off.” Or, “Free shipping over fifty.”', {mood: 'neutral'}),
  cue('bar'),
  sfx('slideUp'),
  say('t607', 'tyler', '[proud] I only needed seventy-two dollars of stuff, so I added a llama-shaped lamp to reach a hundred. Then I got twenty off!'),
  say('f632', 'finn', '[calculating] So you paid eighty dollars. Instead of seventy-two. You spent eight dollars extra to “save” twenty.', {mood: 'confused'}),
  cue('lamp'),
  sfx('boing'),
  say('t608', 'tyler', '[defensive] But I have a llama lamp now.'),
  say('f633', 'finn', '[explaining] Thresholds only help if you were already close, and the extra thing is something you truly wanted. Otherwise, it’s a coupon for spending more.', {mood: 'determined'}),
  say('f662', 'finn', '[tip] Quick check: subtract the discount, then ask if the extra item is worth what it really cost you. For the llama lamp, that was eight dollars.', {mood: 'neutral'}),
  say('t616', 'tyler', '[thoughtful] Honestly? Worth it. He glows.'),
  wait(1.2),
];

// 9 – The unit-price test (warehouse club, giant shelves)
export const sUnit = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f634', 'finn', '[explaining] Now, back to detergent. Bigger isn’t always cheaper. Here’s the test pros use: the unit price.', {mood: 'neutral'}),
  cue('jugs'),
  sfx('thud'),
  say('f635', 'finn', '[explaining] The giant jug is twenty-seven ninety-nine for one hundred forty-six loads. That’s about nineteen cents a load.', {mood: 'neutral'}),
  say('f636', 'finn', '[explaining] The small one is thirteen ninety-nine for sixty-four loads. About twenty-two cents a load. So here, the jumbo really is the better deal.', {mood: 'happy'}),
  cue('shelf'),
  sfx('ding', {vol: 0.5}),
  say('f637', 'finn', '[tip] Lots of store shelf tags already show the unit price in small print. Per ounce, per load, per sheet. That tiny number is your best friend.', {mood: 'determined'}),
  say('t609', 'tyler', '[squinting] Bro, I need glasses to save money?'),
  say('f638', 'finn', '[smug] Or your phone calculator. Price divided by amount. Easy.', {mood: 'smug'}),
  say('u608', 'ruth', '[proud] I keep a tiny calculator in my purse, sugar. The cashiers fear me.'),
  wait(1.2),
];

// 10 – Price tracking: Grandma's notebook vs the price-history chart (library at night)
export const sTrack = [
  music('tender', {vol: 0.3}),
  wait(0.3),
  say('u605', 'ruth', '[proud] In my day, we tracked prices with a pencil. This notebook has the price of coffee since nineteen eighty-two.'),
  cue('notebook'),
  sfx('swish'),
  say('f639', 'finn', '[impressed] Grandma basically invented the price tracker.', {mood: 'happy'}),
  say('f640', 'finn', '[explaining] Today, apps and browser tools show a chart of a product’s price over months. If the Black Friday price is the same as a random Tuesday in March… it’s not a special deal.', {mood: 'neutral'}),
  say('f663', 'finn', '[explaining] Some prices are even lower at other times of the year. So set a price alert, and let the deal come to you instead of chasing it at five in the morning.', {mood: 'happy'}),
  cue('chart'),
  sfx('slideDown'),
  say('f641', 'finn', '[explaining] Two more power moves. Check the return policy, because holiday return windows are often longer. And ask if the store will match a lower price, or refund the difference if it drops.', {mood: 'determined'}),
  say('u606', 'ruth', '[sweet, firm] And never buy anything just because a sign is yelling at you. Signs can’t pay your rent.'),
  wait(1.2),
];

// 11 – Buy now, pay later + credit cards (Mr. Swipe's carnival)
export const sBnpl = [
  music('silly', {vol: 0.3}),
  wait(0.3),
  say('s601', 'swipe', '[smooth, carnival barker] Step right up! Why pay today when you can pay later? And later! And later!'),
  cue('tent'),
  sfx('honk'),
  say('f642', 'finn', '[annoyed] Mister Swipe. Of course you run a carnival now.', {mood: 'angry'}),
  say('f643', 'finn', '[explaining] Buy now, pay later splits a purchase into smaller payments. On Cyber Monday last year, shoppers used it for over a billion dollars of spending.', {mood: 'neutral'}),
  say('f644', 'finn', '[explaining] It can be fine if it’s interest free and you pay on time. But stacking a bunch of them makes it really easy to lose track, and late fees can bite.', {mood: 'worried'}),
  say('t618', 'tyler', '[nervous] I have four pay-later plans right now. I’m pretty sure one of them is for a pizza.'),
  cue('card'),
  sfx('zap'),
  say('s602', 'swipe', '[purring] Or just put it all on the card, friend. Twenty-two percent interest. It’s a party!'),
  say('f645', 'finn', '[explaining] Let’s do the math. A thousand dollars of holiday shopping on a card at twenty-two percent, paying fifty dollars a month, takes about two years to pay off.', {mood: 'neutral'}),
  cue('interest'),
  sfx('slideUp'),
  say('f646', 'finn', '[amazed] And about two hundred fifty-seven dollars goes to interest. That eats your whole discount. And then some.', {mood: 'surprised', loud: true}),
  say('s603', 'swipe', '[delighted] Happy holidays to me!'),
  wait(1.2),
];

// 12 – The "you saved" illusion (Tyler's living room buried in boxes)
export const sSaved = [
  music('tension', {vol: 0.26}),
  wait(0.3),
  say('t610', 'tyler', '[proud, holding a long receipt] Bro, look at my receipt. It says I saved four hundred dollars!'),
  cue('receipt'),
  sfx('typing', {vol: 0.4}),
  say('f647', 'finn', '[reading] Total spent: one thousand one hundred dollars. Tyler, you didn’t save four hundred. You spent eleven hundred.', {mood: 'confused'}),
  say('f664', 'finn', '[explaining] Stores love printing “you saved” in big letters, because it makes spending feel like winning.', {mood: 'neutral'}),
  say('t611', 'tyler', '[confused] But… it was on sale.'),
  say('f648', 'finn', '[explaining] Here’s the rule: if you weren’t going to buy it anyway, a discount isn’t savings. It’s spending. Forty percent off something you don’t need is still one hundred percent of money gone.', {mood: 'determined'}),
  cue('boxes'),
  sfx('thud'),
  say('t612', 'tyler', '[quietly] I bought a heated toilet seat. I don’t even own a toilet. I rent.'),
  say('f649', 'finn', '[kind] Good news: you can probably return most of it. Keep the detergent. That one was legit.', {mood: 'happy'}),
  wait(1.2),
];

// 13 – Recap: the Cyber Monday checklist (neon garage, deal-checker machine)
export const sRecap = [
  music('theme', {vol: 0.3}),
  wait(0.3),
  say('f650', 'finn', '[coach] Cyber Monday is expected to be even bigger, around fifteen billion dollars online. So here’s your deal checklist.', {mood: 'determined'}),
  cue('c1'),
  sfx('pop'),
  say('f651', 'finn', '[counting] One. Was I going to buy this anyway?', {mood: 'neutral'}),
  cue('c2'),
  sfx('pop'),
  say('f652', 'finn', '[counting] Two. Is the price actually lower? Check the price history, not the sticker.', {mood: 'neutral'}),
  cue('c3'),
  sfx('pop'),
  say('f653', 'finn', '[counting] Three. What’s the unit price? Bigger isn’t always cheaper.', {mood: 'neutral'}),
  cue('c4'),
  sfx('pop'),
  say('f654', 'finn', '[counting] Four. Can I pay for it today, without interest?', {mood: 'neutral'}),
  cue('c5'),
  sfx('pop'),
  say('f655', 'finn', '[counting] Five. Can I return it if I change my mind?', {mood: 'happy'}),
  cue('done'),
  sfx('tada', {vol: 0.4}),
  say('f656', 'finn', '[happy] Five yeses? Buy it and enjoy it. Any no? Walk away. The deal will survive.', {mood: 'happy'}),
  say('k604', 'tick', '[tiny voice] It will. I always come back.'),
  wait(0.4),
];

// 14 – Outro: returns counter, Tyler's comeback
export const sOutro = [
  music('tender', {vol: 0.32}),
  wait(0.4),
  say('t613', 'tyler', '[proud] Bro, I returned the toilet seat, the llama lamp, and three phone cases for a phone I don’t have. I got nine hundred dollars back.'),
  cue('refund'),
  sfx('tada', {vol: 0.4}),
  say('f657', 'finn', '[impressed] Tyler! Best deal of your life. And you still have the detergent.', {mood: 'happy'}),
  say('t614', 'tyler', '[happy] Lavender breeze, bro. Clean clothes, clean budget.'),
  say('f658', 'finn', '[warm, to camera] Black Friday isn’t good or bad. It’s a tool. Buy what you need, check the real price, and let the hype walk right past you.', {mood: 'happy'}),
  cue('sub'),
  say('f659', 'finn', '[upbeat] If this helped, hit subscribe. It’s free, no countdown timer, and it never goes out of stock.', {mood: 'happy'}),
  sfx('click'),
  say('u607', 'ruth', '[offscreen, proud] I subscribed with my notebook, sugar!'),
  sfx('ding', {vol: 0.5}),
  beat('end', 2.6),
];
