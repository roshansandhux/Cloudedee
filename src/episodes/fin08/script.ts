// fin08 – "Nvidia Just Lost 25% — What's REALLY Going On?" – Finnomics (neon look, chunk captions, offline voices,
// Finn = BOY voice (Kokoro am_puck pitched +22%), self-made music, no tease, every speaker on screen).
// Facts (checked 2026-12-01). Real people are NOT drawn (empty witness chair + leather jacket + name plates only).
// - Stock (Nasdaq data via news): record close $239.24 on Oct 6 2026; Oct 30 close $204.64; Nov 20 fell 14.01% to $125.53 (2026 low close);
//   Nov 30 close $152.55 → November −25.5%, worst month since April 2022; ≈ 36% below the record (python: 152.55/239.24−1 = −36.2%).
// - Q3 fiscal 2027 (quarter ended Oct 25, reported Nov 17 2026; Nvidia press release / SEC): revenue $115.8B (+103% y/y), data center $107.6B
//   (+110%), Q4 outlook $130B ±3% (assumes no data-center compute revenue from China).
// - Leadership: Nov 12 2026 Nvidia announced Jensen Huang stepped down (8-K); board chair Harvey Jones cited "personal behavior inconsistent
//   with the company's code of conduct"; CFO Colette Kress interim CEO. Nov 23: board unanimously reinstated him; independent investigation
//   continues (Nvidia press release/8-K). Lawmakers raised concerns about a woman they allege is linked to Chinese intelligence; China denies it;
//   Nvidia's board says it has no reason to believe national security or company secrets were compromised. (CNBC, PBS, The Hill, Fortune.)
// - Hearing: Senate Banking Committee, Thursday Dec 3 2026, 10 a.m. Eastern, "Protecting America's AI Advantage: Oversight of U.S. Export
//   Controls", Huang the only witness, chair Sen. Tim Scott; closed-door House interviews Dec 1–2. Sen. Elizabeth Warren: Huang and the board
//   "still owe Congress answers" on export-control compliance (Senate Banking minority press release / The Hill).
// - Analysts (MarketBeat/Stockanalysis, late Nov): average 12-month targets ≈ $240–260, after big cuts. Targets are opinions, often wrong.
// - Context callbacks: Nov 5 2026 AI selloff (Nvidia −9.3%), expected Fed hike Dec 9 (fin07).
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

// 1 – Cold open: Tyler's bedroom "GPU shrine", portfolio app
export const sCold = [
  music('silly', {vol: 0.24}),
  wait(0.4),
  say('t801', 'tyler', 'Bro. Welcome to my shrine. Graphics card posters, a leather jacket, and my proudest investment: Nvidia stock.'),
  say('f801', 'finn', 'Tyler, when did you buy it?', {mood: 'neutral'}),
  say('t802', 'tyler', 'October sixth. The very top. Two hundred thirty nine dollars a share. I have great timing. Like, legendary.'),
  cue('app'),
  sfx('sadTrombone', {vol: 0.5}),
  say('f802', 'finn', 'Tyler, it closed November at one hundred fifty two. That is about thirty six percent down.', {mood: 'worried'}),
  say('t803', 'tyler', 'I am not crying. My graphics card is just running really hot near my eyes.'),
  cue('hook'),
  music('tension', {vol: 0.26}),
  say('f803', 'finn', 'Nvidia, the company that makes the chips almost all of AI runs on, just lost about twenty five percent in one month. Its CEO quit, came back eleven days later, and on Thursday he testifies before the Senate.', {mood: 'determined'}),
  say('f804', 'finn', 'So what is really going on? And is this a bargain, or a warning sign? Let us find out.', {mood: 'determined'}),
  cue('title'),
  music('theme', {vol: 0.4}),
  sfx('whoosh'),
  beat('titleCard', 3.4),
];

// 2 – Studio: neon garage, GPU green edition
export const sIntro = [
  music('silly', {vol: 0.28}),
  wait(0.3),
  say('f805', 'finn', 'Welcome to Finnomics! Today the garage is glowing green, because we are talking about the most famous chip company on Earth.', {mood: 'happy'}),
  cue('moth'),
  sfx('squeak'),
  say('f806', 'finn', 'My moth tried to buy one share. He had zero dollars. The broker said, nice try, buddy.', {mood: 'smug'}),
  say('f8b1', 'finn', 'He is now saving up. Current savings: one crumb. He says it is a long term investment.', {mood: 'smug'}),
  say('f807', 'finn', 'Reminder: this is not financial advice. I am fourteen. The only stock I own is a stock of instant noodles.', {mood: 'neutral'}),
  say('f808', 'finn', 'Today: what Nvidia does, how the crash happened, the leadership drama, what the Senate wants to know, and how to think about bargain or warning sign.', {mood: 'determined'}),
  wait(0.9),
];

// 3 – What is Nvidia? Inside a giant glowing chip city, meet Gigi the GPU
export const sWhat = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f809', 'finn', 'First: what does Nvidia actually do? It designs the super powerful chips that train and run AI. Every chatbot, every AI image, needs mountains of them.', {mood: 'neutral'}),
  cue('gigi'),
  sfx('sparkle'),
  say('g801', 'gigi', 'Hi! I am Gigi, a graphics chip. I used to make video games look pretty. Now I do maths for robots. A LOT of maths.'),
  say('f8a1', 'finn', 'Nvidia started in nineteen ninety three making graphics chips for video games. Then people realised those same chips are amazing at the kind of maths AI needs.', {mood: 'neutral'}),
  say('g805', 'gigi', 'One day I was rendering dragons. The next day everyone wanted me to write their homework. Career change!'),
  say('f810', 'finn', 'And business is wild. In its last quarter, Nvidia made one hundred fifteen point eight billion dollars in revenue. That is more than double a year earlier.', {mood: 'surprised'}),
  cue('rev'),
  sfx('ding'),
  say('f811', 'finn', 'About one hundred seven billion of that came from data centers, the giant buildings full of chips for AI.', {mood: 'neutral'}),
  say('g802', 'gigi', 'And next quarter they expect around one hundred thirty billion. I am basically the most popular kid at school.'),
  say('f8b2', 'finn', 'To compare: a big famous restaurant chain might make a few billion dollars in a whole year. Nvidia made over a hundred billion in three months.', {mood: 'surprised'}),
  say('f812', 'finn', 'So here is the weird part. Sales doubled. And the stock still crashed. How does that happen?', {mood: 'confused'}),
  wait(0.9),
];

// 4 – The crash in numbers: night-time roller coaster
export const sCrash = [
  music('tension', {vol: 0.26}),
  wait(0.3),
  say('f813', 'finn', 'Hop in. This roller coaster is Nvidia’s stock price. October sixth: the record. About two hundred thirty nine dollars a share.', {mood: 'happy'}),
  cue('top'),
  sfx('slideUp'),
  say('t804', 'tyler', 'That is where I got on! The view is amazing up here!'),
  say('f814', 'finn', 'End of October: about two hundred five. Then November happened.', {mood: 'worried'}),
  cue('drop'),
  sfx('slideDown'),
  say('f815', 'finn', 'November fifth: the big AI selloff. Nvidia fell more than nine percent in one day.', {mood: 'worried'}),
  say('f816', 'finn', 'November twentieth: another fourteen percent in a single day, down to about one hundred twenty five dollars. The lowest close of the year.', {mood: 'surprised'}),
  cue('bottom'),
  sfx('thud'),
  say('t805', 'tyler', 'I left my stomach somewhere around one eighty!'),
  say('f8a2', 'finn', 'For a company that big, a fourteen percent drop in one day means many billions of dollars of value disappearing before lunch.', {mood: 'worried'}),
  say('f817', 'finn', 'Then it bounced. By the end of November it was back to about one hundred fifty two. But for the whole month, that is minus twenty five and a half percent. Its worst month since twenty twenty two.', {mood: 'neutral'}),
  cue('month'),
  sfx('ding'),
  say('f818', 'finn', 'And compared to the October record, it is still about thirty six percent lower.', {mood: 'neutral'}),
  say('t811', 'tyler', 'So if I had bought at the bottom on November twentieth, I would be up?'),
  say('f8b3', 'finn', 'About twenty one percent from that low, yes. But nobody rings a bell at the bottom. That is the whole problem with timing the market.', {mood: 'smug'}),
  wait(0.9),
];

// 5 – The leadership crisis: a ship in a storm
export const sShip = [
  music('chase', {vol: 0.26}),
  wait(0.3),
  say('f819', 'finn', 'Now the drama. Picture Nvidia as a giant ship. For more than thirty years, one captain: co-founder Jensen Huang, famous for his black leather jacket.', {mood: 'neutral'}),
  cue('ship'),
  sfx('splash'),
  say('f820', 'finn', 'On November twelfth, Nvidia announced he was stepping down. The board chair said it was because of personal behavior that broke the company’s code of conduct.', {mood: 'worried'}),
  cue('overboard'),
  sfx('whoosh'),
  say('f821', 'finn', 'The finance chief, Colette Kress, took the wheel as interim CEO. And investors did what investors do when a ship loses its captain in a storm.', {mood: 'neutral'}),
  say('t806', 'tyler', 'Panic?'),
  say('f822', 'finn', 'Panic.', {mood: 'smug'}),
  say('t808', 'tyler', 'Bro, I would also panic if my captain jumped off the boat. Mostly because I cannot swim.'),
  sfx('rumble'),
  say('f823', 'finn', 'Then, on November twenty third, eleven days later, the board voted unanimously to bring him back as CEO. The stock jumped about thirty one percent that day.', {mood: 'surprised'}),
  cue('back'),
  sfx('tada', {vol: 0.4}),
  say('f824', 'finn', 'But the story is not over. An independent investigation is still going, and Congress has questions.', {mood: 'determined'}),
  say('t810', 'tyler', 'So the captain is back, but the coast guard still wants to talk to him. Got it. Very normal boat.'),
  wait(0.9),
];

// 6 – Why Congress cares: a giant chessboard with chips and borders
export const sChess = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f825', 'finn', 'Why does Congress care about a chip company? Because AI chips are like the queen on a chessboard. Whoever has the best ones has a huge advantage.', {mood: 'neutral'}),
  cue('board'),
  sfx('click'),
  say('f826', 'finn', 'So the United States has export controls. Rules that say the most advanced chips cannot be sold to certain countries, especially China.', {mood: 'determined'}),
  cue('wall'),
  sfx('thud'),
  say('g803', 'gigi', 'I am not allowed to travel. My passport just says, absolutely not.'),
  say('f827', 'finn', 'Lawmakers want to know if any of these chips slipped past the rules, and whether any secrets leaked. Some of them raised concerns about a woman they allege is linked to Chinese intelligence.', {mood: 'worried'}),
  say('f828', 'finn', 'China denies it. And Nvidia’s board says it has no reason to believe national security or company secrets were compromised.', {mood: 'neutral'}),
  say('f8a3', 'finn', 'And here is a money detail. Nvidia\u2019s own forecast for next quarter already assumes zero data center chip sales to China. So investors are watching whether the rules get even tighter.', {mood: 'determined'}),
  say('f829', 'finn', 'So these are questions, not answers. And on Thursday, the questions get asked out loud.', {mood: 'determined'}),
  say('g806', 'gigi', 'I just want everyone to know: I am a very good chip. I do my maths and I go where I am allowed. Mostly data centers in sunny places.'),
  wait(0.9),
];

// 7 – Hearing preview: a Senate hearing room (generic, nobody real drawn)
export const sHearing = [
  music('tension', {vol: 0.26}),
  wait(0.3),
  say('f830', 'finn', 'Here is the room. Thursday, December third, ten a m Eastern. The Senate Banking Committee. One witness: the Nvidia CEO.', {mood: 'neutral'}),
  cue('room'),
  sfx('knock'),
  say('f831', 'finn', 'The hearing is called "Protecting America’s AI Advantage." It is about export controls, and whether advanced chips ended up where they should not.', {mood: 'neutral'}),
  say('f832', 'finn', 'Before that, he has closed door meetings with House committees. But Thursday is the part the public can actually watch.', {mood: 'neutral'}),
  say('t809', 'tyler', 'Can I go? I have a leather jacket. I could sit in the back and look important.'),
  say('f8a4', 'finn', 'Tyler, you can watch the stream. Like everyone else.', {mood: 'smug'}),
  say('f833', 'finn', 'One senator, Elizabeth Warren, said bringing him back does not change that he and the board still owe Congress answers.', {mood: 'worried'}),
  cue('quote'),
  sfx('ding'),
  say('r801', 'ruth', 'Ooh, a hearing. I am bringing popcorn and my reading glasses. The good ones.'),
  say('f834', 'finn', 'Here is what to watch. One: does he explain how Nvidia checks where its chips end up? Two: any new rules or limits on sales? Three: does anything new come out about the investigation?', {mood: 'determined'}),
  cue('watch'),
  sfx('pop'),
  say('f835', 'finn', 'Because for investors, the scariest thing is not bad news. It is surprise news.', {mood: 'smug'}),
  say('r807', 'ruth', 'Surprise news is like a surprise visit from your mother-in-law. Nobody likes it, and everybody suddenly cleans the house.'),
  wait(0.9),
];

// 8 – It's not only the drama: the weather station
export const sWeather = [
  music('curious', {vol: 0.3}),
  wait(0.3),
  say('f836', 'finn', 'But here is the thing. The drama is not the only storm. Look at the weather map for all AI stocks.', {mood: 'neutral'}),
  cue('map'),
  sfx('whoosh'),
  say('f837', 'finn', 'Storm one: fears of an AI bubble. Companies are spending hundreds of billions on chips, and investors worry the profits will not keep up.', {mood: 'worried'}),
  say('f838', 'finn', 'Storm two: the Fed is expected to raise interest rates again on December ninth. Higher rates usually hurt fast growing stocks the most.', {mood: 'worried'}),
  say('h801', 'thermo', 'Sorry. It is cold outside, but the prices inside are still too hot. I have to turn the dial.'),
  cue('thermo'),
  sfx('ding'),
  say('f839', 'finn', 'Storm three: borrowed money. When prices drop, people who bought with loans get forced to sell. That pushes prices down even faster.', {mood: 'determined'}),
  say('g804', 'gigi', 'So it is not all my fault? Oh thank goodness. I was going to go cry in the cooling fans.'),
  say('f840', 'finn', 'Right. A great company and a great stock price are two different things. You can sell amazing lemonade, but if you charged two hundred dollars a cup, the price can still fall.', {mood: 'smug'}),
  wait(0.9),
];

// 9 – Bargain or warning sign? Mr. Swipe's game show
export const sShow = [
  music('silly', {vol: 0.3}),
  wait(0.3),
  say('s801', 'swipe', 'Welcome to Bargain or Bomb! The game where you guess if a falling stock is a sale or a trap! And if you need money to play, I have a lovely loan for you!'),
  cue('show'),
  sfx('tada', {vol: 0.4}),
  say('f841', 'finn', 'No loans, Mr. Swipe. Okay, let us look at both sides. The bargain side first.', {mood: 'smug'}),
  cue('bull'),
  sfx('ding'),
  say('f842', 'finn', 'Revenue more than doubled. The company expects even more next quarter. And on average, Wall Street analysts still think the price will be higher in a year.', {mood: 'happy'}),
  say('f843', 'finn', 'Now the warning side. Analysts already cut those targets a lot. The leadership questions are not settled. And if AI spending slows down, chip sales could too.', {mood: 'worried'}),
  say('f8a5', 'finn', 'And remember: a stock is not cheap just because it fell. It is only a bargain if the price is low compared to the profits the company will make in the future. And the future is the part nobody can see.', {mood: 'neutral'}),
  cue('bear'),
  sfx('bonk'),
  say('s802', 'swipe', 'So what is it, kid? Bargain or bomb? The audience is waiting! Lock in your answer!'),
  say('f844', 'finn', 'Honestly? Nobody knows. Not me, not analysts, not a credit card with a mustache. Anyone who says they are sure is selling something.', {mood: 'determined'}),
  sfx('sadTrombone', {vol: 0.5}),
  say('s803', 'swipe', 'Rude. Accurate, but rude.'),
  say('f8b4', 'finn', 'If you ever feel sure about one stock, ask yourself one question: what would I do if it dropped another thirty percent tomorrow? If the answer is panic, it is too big a bet.', {mood: 'determined'}),
  wait(0.9),
];

// 10 – Grandma Ruth's rules for scary headlines: her greenhouse
export const sRuth = [
  music('tender', {vol: 0.28}),
  wait(0.3),
  say('f845', 'finn', 'So what should a normal person do when a famous stock crashes? I asked the smartest investor I know.', {mood: 'happy'}),
  cue('greenhouse'),
  sfx('sparkle'),
  say('r802', 'ruth', 'Rule one, sugar: never put money in one single stock if you need that money soon. Rent money is not gambling money.'),
  say('r803', 'ruth', 'Rule two: never buy stocks with borrowed money. That is how a bad day turns into a disaster.'),
  say('r804', 'ruth', 'Rule three: if you own an index fund that follows the whole market, you probably already own a slice of Nvidia. No drama needed.'),
  cue('pie'),
  sfx('ding'),
  say('r805', 'ruth', 'And rule four: think in years, not days. You plant a seed, you water it, and you do not dig it up every morning to check if it is growing.'),
  say('f8a6', 'finn', 'That is called dollar cost averaging. You invest the same small amount every month. When prices are high you buy a little less, when prices are low you buy a little more. No crystal ball needed.', {mood: 'happy'}),
  say('f846', 'finn', 'Grandma, how did you handle crashes in the past?', {mood: 'neutral'}),
  say('r806', 'ruth', 'I turned off the news, made a pie, and kept investing a little every month. The pie helped the most.'),
  say('f8a7', 'finn', 'So the plan is: diversify, never borrow to invest, think long term, and keep some pie money. That last one is Grandma\u2019s rule, not mine.', {mood: 'smug'}),
  wait(0.9),
];

// 11 – Recap on the studio screen
export const sRecap = [
  music('theme', {vol: 0.34}),
  wait(0.3),
  say('f847', 'finn', 'Quick recap. Nvidia lost about twenty five percent in November and is about thirty six percent below its record.', {mood: 'neutral'}),
  say('f848', 'finn', 'The business is still growing fast. But the CEO drama, the export control questions, AI bubble fears and rising rates all hit the stock at once.', {mood: 'neutral'}),
  say('f849', 'finn', 'On Thursday, the Senate asks its questions in public. Watch for answers about chips and China, and any surprises about the investigation.', {mood: 'determined'}),
  say('f850', 'finn', 'And bargain or warning sign? Nobody knows for sure. So follow Grandma’s rules, not the hype.', {mood: 'smug'}),
  wait(0.9),
];

// 12 – Outro: back in Tyler's shrine
export const sOutro = [
  music('silly', {vol: 0.28}),
  wait(0.3),
  say('t807', 'tyler', 'Okay. New plan. I am not panic selling, and I am not borrowing money to buy more. I am just… holding. And maybe buying an index fund.'),
  cue('calm'),
  sfx('tada', {vol: 0.4}),
  say('s804', 'swipe', 'No loan? No panic? This is the worst stock market crash of my life!'),
  say('f851', 'finn', 'If this helped, hit subscribe, and send it to the friend who bought at the very top. We all have one.', {mood: 'happy'}),
  cue('sub'),
  sfx('pop'),
  wait(1.6),
];
