# fin11 – "How a $1 TRILLION Bet on AI Could Go Wrong" (Finnomics, PaperBillions-style format: opens on the thumbnail scene,
# Finn narrates, a new mini-skit every few lines, in-scene labels, NO captions like fin10). New character: Bubbles (the AI bubble).
# SOURCES
# Big Tech 2026 capex: Amazon ~$220B, Alphabet $195–205B, Microsoft ~$170B, Meta $135–145B → combined ~$720–740B (Q3 2026 guidance, late Oct 2026);
#   2025 combined ~$410B (aiweekly / valueaddvc / mlq.ai summaries of company guidance). Includes some non-AI spending.
# OpenAI compute deals ≈ $1 trillion+ (Bloomberg Oct 2025, The Register Nov 2025): Oracle $300B over 5 years from 2027; Nvidia to invest up to $100B
#   while OpenAI buys Nvidia chips for 10 GW; AMD 6 GW; Broadcom, Microsoft, AWS $38B, CoreWeave.
# OpenAI Q3 2026: revenue ~$10B (+50%), operating loss ~$10.9B (Forbes, Nov 11 2026, citing WSJ). OpenAI cut its fundraising target from $30B at ≥$1.4T to
#   up to $20B at a $1.25T valuation (FT via CoinDesk/Benzinga, Dec 1 2026).
# Debt: Alphabet, Amazon, Oracle, Meta, Microsoft issued ~$121B of bonds in 2025 vs ~$40B in 2020; Morgan Stanley: up to ~$400B could be raised in 2026.
#   Meta's Hyperion (Louisiana) data center: ~$27B financed through a joint venture with Blue Owl, kept off Meta's balance sheet (Bloomberg/NPR).
# MIT NANDA "The GenAI Divide" (Aug 2025): ~95% of company gen-AI pilots showed no measurable profit impact (150 interviews, 350 surveys, 300 deployments).
# Nov 5 2026 (AP/Reuters): S&P 500 −4.4% (worst day since April 2025), Nasdaq −5.5%, Nvidia −9.3%, Nasdaq 100 lost ~$2.5T in market value.
# Dot-com: Nasdaq peaked 5,048.62 on Mar 10 2000, fell ~78% by Oct 2002; Cisco became the world's most valuable company ($555B, Mar 27 2000), then fell
#   ~86–90% and only got back above its 2000 high about 25 years later (Nasdaq.com / Yahoo Finance 2025).
# Maths: $730B / 365 = $2.0B per day; $730B / 52 = $14B per week. 78% drop needs +355% to recover (1/0.22 − 1).
L = [
# ---- open on the thumbnail scene
('f201','finn',"This is the biggest bet in the history of money. Tech companies are pouring around seven hundred thirty billion dollars into AI in just one year."),
('b201','bubbles',"Hi! I'm Bubbles. Everyone keeps blowing into me. I've never been this big. I feel amazing. Slightly tight, but amazing."),
('f202','finn',"And one AI company alone has signed deals worth around one trillion dollars. So here's the question everyone on Wall Street is asking."),
('f203','finn',"Is this the future of the world? Or is it a bubble that's about to pop? And if it pops, what happens to your money?"),
('b202','bubbles',"Pop? Me? Please. I'm a very responsible bubble. Who's holding that pin?"),
# ---- intro
('f204','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, I'm literally fourteen. My moth piggy bank is one hundred percent cash. Zero percent AI."),
('f205','finn',"Today we follow the money. Who's spending it, who's borrowing it, who's earning it, and what history says happens next."),
# ---- ch1: what is a bubble
('f206','finn',"Chapter one: what even is a bubble? Let's start with Tyler's lemonade stand."),
('t201','tyler',"Bro, welcome to Tyler's Lemonade. One cup, one dollar. Business is great."),
('f207','finn',"Then everyone hears lemonade is the future. People line up to buy a piece of Tyler's stand. Not the lemonade. The stand."),
('t202','tyler',"Someone offered me fifty dollars for one percent of my stand. Then a hundred. Then a thousand. I'm a lemon billionaire!"),
('f208','finn',"But the stand still only sells a few cups a day. The price people pay for the business went way higher than the money the business actually makes."),
('f209','finn',"That's a bubble. Prices go up because people expect prices to go up. Until one day, everyone asks: wait, how much lemonade are we actually selling?"),
('r201','ruth',"I saw this in nineteen ninety nine. Everyone's nephew was a stock genius. Then, poof. The geniuses went back to delivering pizza."),
# ---- ch2: the spending
('f210','finn',"Chapter two: the spending. Amazon, Microsoft, Google's parent Alphabet and Meta are expected to spend around seven hundred twenty to seven hundred forty billion dollars this year."),
('f211','finn',"Last year it was about four hundred ten billion. So in one year it almost doubled."),
('f212','finn',"Let's do the math. Seven hundred thirty billion divided by three hundred sixty five days is about two billion dollars. Every. Single. Day."),
('t203','tyler',"Two billion a day? I spend twelve dollars a day and I'm already broke by lunch."),
('f213','finn',"Most of it goes into data centers. Giant buildings full of computer chips that train and run AI. Some are as big as many football fields."),
('g201','gigi',"Hi, it's Gigi the GPU again! My cousins live in those buildings. Thousands and thousands of us, doing math all day and night."),
('f214','finn',"And those buildings need huge amounts of electricity, cooling, land and chips. All of that costs money before a single dollar of profit comes back."),
# ---- ch3: the trillion promises
('f215','finn',"Chapter three: the trillion dollar promises. OpenAI, the company behind ChatGPT, signed deals to buy massive amounts of computing power."),
('f216','finn',"Oracle: about three hundred billion dollars over five years, starting in twenty twenty seven. Plus deals with Microsoft, Amazon, AMD, Broadcom and Nvidia."),
('f217','finn',"Added together, these deals are worth around one trillion dollars. That's more than most countries make in a whole year."),
('b203','bubbles',"A trillion dollars of promises! I can feel myself growing. Is it hot in here, or is it just me?"),
('f218','finn',"The key word is promises. These are commitments to pay over many years. The money mostly has to come from future growth."),
# ---- ch4: the money circle
('f219','finn',"Chapter four: the money circle. This is the part that makes some experts nervous."),
('f220','finn',"Nvidia agreed to invest up to one hundred billion dollars in OpenAI. And OpenAI plans to use money like that to buy, guess what, Nvidia chips."),
('t204','tyler',"Wait. So Nvidia gives OpenAI money, and OpenAI gives the money back to Nvidia?"),
('f221','finn',"Kind of. Imagine I give you ten dollars, and you use it to buy my pizza. My pizza sales go up. But did anyone new actually want pizza?"),
('t205','tyler',"Bro, I always want pizza."),
('f222','finn',"Critics call these circular deals. Money goes around in a loop, and every company's sales look bigger. Supporters say it's normal for partners to invest in each other."),
('r202','ruth',"In my day we called that two friends paying each other compliments. It feels nice, but it doesn't pay the rent."),
('g202','gigi',"To be fair, the chips are real. I'm real! I do real math. The question is whether people will pay enough for the answers."),
# ---- ch5: the revenue gap
('f223','finn',"Chapter five: the revenue gap. Here's the scary math."),
('f224','finn',"In the third quarter of this year, OpenAI brought in about ten billion dollars in revenue. That's up fifty percent. Great!"),
('f225','finn',"But in the same three months, its operating loss was about ten point nine billion dollars. It spent more than it earned. A lot more."),
('t206','tyler',"So it's like my lemonade stand, but I pay two dollars for every one dollar cup?"),
('f226','finn',"Exactly. That can work for a while if you're growing super fast and investors keep giving you money. But investors are starting to ask questions."),
('f227','finn',"This week, reports said OpenAI cut its fundraising target from thirty billion dollars to up to twenty billion, at a lower valuation of one point two five trillion."),
('b204','bubbles',"Lower valuation? Who said lower? I didn't hear that. La la la. Still huge. Still shiny."),
('f228','finn',"To be fair, AI revenue is growing fast. Its rival Anthropic just went public and reported almost seventeen billion dollars in quarterly revenue. The money is real. The question is whether it's enough, fast enough."),
# ---- ch6: the debt
('s201','swipe',"Did someone say they need money? Mister Swipe, at your service. Data center on credit? Sign right here."),
('f229','finn',"Chapter six: the debt. Mister Swipe is excited for a reason. A lot of this AI building is paid for with borrowed money."),
('f230','finn',"In twenty twenty five, the biggest tech companies sold about one hundred twenty one billion dollars of bonds. In twenty twenty it was about forty billion."),
('f231','finn',"A bond is basically an IOU. Investors lend the company money, and the company pays it back later with interest."),
('f232','finn',"Morgan Stanley estimated these companies could borrow up to about four hundred billion dollars in bonds this year alone."),
('f233','finn',"Some deals are even kept off the company's own books. Meta's giant Louisiana data center was financed with about twenty seven billion dollars through a separate partnership."),
('s202','swipe',"Off the books! My favorite place. Like a secret snack drawer, but for billions."),
('r203','ruth',"Borrowing isn't evil. Banks build bridges with it. But borrowed money only works if the thing you build earns more than the interest. Otherwise you're just renting a dream."),
# ---- ch7: does it actually work
('f234','finn',"Chapter seven: is AI actually making companies money? A twenty twenty five MIT study looked at company AI projects."),
('f235','finn',"It found that about ninety five percent of company AI pilot projects showed no measurable profit impact. Only about five percent really paid off."),
('t207','tyler',"Ninety five percent? That's my New Year's resolutions success rate. But backwards."),
('f236','finn',"That doesn't mean AI is useless. Lots of people use it every day. It means turning cool AI into real profit is harder than the hype says."),
('g203','gigi',"It's like having a super fast calculator. Super cool. But you still need to know what problem to solve."),
# ---- ch8: the crack
('f237','finn',"Chapter eight: the first crack. November fifth, twenty twenty six."),
('f238','finn',"AI stocks crashed. The S and P five hundred fell four point four percent, its worst day since April twenty twenty five. The Nasdaq fell five point five percent."),
('f239','finn',"Nvidia dropped about nine percent in one day. And the biggest one hundred stocks on the Nasdaq lost around two and a half trillion dollars in value."),
('b205','bubbles',"Ow. That pinched. I'm fine. I'm totally fine. Is something leaking?"),
('f240','finn',"Why? Investors started worrying about the cost of all these data centers, the borrowing, and whether the AI money will come in fast enough."),
('t208','tyler',"I sold everything that day. Then it went up a little. Then I bought back in. Then it went down. I'm basically a yo yo with a brokerage account."),
('r204','ruth',"Sweetie, panic is the most expensive emotion in the stock market."),
# ---- ch9: history – dot-com
('f241','finn',"Chapter nine: history. Has this happened before? Yes. Let's time travel to the year two thousand."),
('f242','finn',"The internet was the hot new thing. Every company with dot com in its name shot up. The Nasdaq hit a record of about five thousand forty eight in March two thousand."),
('f243','finn',"Then it fell about seventy eight percent over the next two and a half years. Seventy eight!"),
('f244','finn',"Cisco made the equipment the internet ran on. Kind of like Nvidia today. In March two thousand, it became the most valuable company in the world, at around five hundred fifty five billion dollars."),
('f245','finn',"Then its stock fell around eighty five percent. And it took about twenty five years just to get back to its old high."),
('t209','tyler',"Twenty five years? I'd be like, forty seven. That's basically a fossil."),
('r205','ruth',"Watch it. I'm older than Cisco."),
('f246','finn',"Here's the twist. The internet was real! It changed everything. The bubble was not the technology. The bubble was the price people paid for it."),
('f247','finn',"Also, when something falls seventy eight percent, it needs to go up about three hundred fifty five percent just to get back to where it was. That's why big crashes take so long to heal."),
# ---- ch10: the other side
('f248','finn',"Chapter ten: the other side. It's only fair to say not everyone thinks this is a bubble."),
('f249','finn',"Supporters say AI is already used by hundreds of millions of people, revenue is growing super fast, and the giant companies paying for it make huge profits from other businesses."),
('g204','gigi',"Plus, unlike some dot com companies, Big Tech actually has real money coming in. Google still sells ads. Amazon still sells everything."),
('f250','finn',"So maybe it's a bubble. Maybe it's the start of something huge. Maybe it's both, like the internet was. Nobody knows for sure. Anyone who says they do is guessing."),
('b206','bubbles',"Finally, some respect! I contain multitudes. And air. Mostly air."),
# ---- ch11: what it means for you
('f251','finn',"Chapter eleven: what does this mean for you? Even if you don't own a single tech stock."),
('f252','finn',"If you have a retirement account or an index fund, you probably own a lot of these companies already. Tech is now a huge part of the stock market."),
('r206','ruth',"Rule one: don't put all your eggs in one shiny basket. Spread your money across lots of companies and different kinds of investments."),
('f253','finn',"Rule two: never buy hype with borrowed money. Bubbles pop hardest on people who borrowed to ride them."),
('s203','swipe',"Boo. Rule two is my least favorite rule."),
('f254','finn',"Rule three: keep an emergency fund in cash, so a crash never forces you to sell at the worst moment."),
('t210','tyler',"Rule four: don't buy something just because your cousin's group chat said it's going to the moon."),
('f255','finn',"Tyler, that's actually a great rule."),
('t211','tyler',"I learned it the hard way. Three times."),
('r207','ruth',"Rule five: if you invest for the long run, keep going through the ups and downs. Time is more powerful than timing."),
# ---- ending
('f256','finn',"So, is AI a bubble? Maybe. Is AI real? Definitely. The trick is to enjoy the future without betting your rent money on it."),
('b207','bubbles',"Thank you, Finn. I think I'll just float gently for a while. Nobody bring a pin, please."),
('f257','finn',"And my moth? He looked at the AI bubble, looked at his one crumb, and decided to diversify. Now he has two crumbs. Legend."),
('f258','finn',"If this made you smarter about money, hit like and subscribe to Finnomics. See you in the next one."),
]
S1 = [ # Short 1 – the AI money circle
('f2a1','finn',"Here's the weirdest money trick in AI right now. Watch the money go in a circle."),
('f2a2','finn',"Nvidia agreed to invest up to one hundred billion dollars in OpenAI."),
('f2a3','finn',"And OpenAI plans to use money like that to buy Nvidia chips. So Nvidia's sales go up."),
('t2a1','tyler',"Wait. So they're paying each other? That's like me buying my own lemonade to look popular."),
('f2a4','finn',"Critics call it circular deals. Supporters say partners invest in each other all the time."),
('r2a1','ruth',"Either way, the real question is simple. Will regular customers pay enough to keep the circle spinning?"),
('f2a5','finn',"Because OpenAI made about ten billion last quarter, but lost about ten point nine billion."),
('t2a2','tyler',"So the circle is spinning, but the snack bar is losing money? Bro, that's my whole budget."),
('f2a6','finn',"Exactly. A circle of money can look amazing, until someone outside the circle has to pay the bill."),
('cta11','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
S2 = [ # Short 2 – Cisco: from #1 company to 25 years underwater
('f2b1','finn',"In the year two thousand, this company was the most valuable company in the world."),
('f2b2','finn',"Cisco made the equipment the internet ran on. Kind of like Nvidia today. It hit around five hundred fifty five billion dollars."),
('t2b1','tyler',"So everyone who bought it got rich, right?"),
('f2b3','finn',"Nope. The stock fell around eighty five percent. And it took about twenty five years to get back to its old high."),
('t2b2','tyler',"Twenty five years? If I bought at the top, I'd get my money back when I'm basically a grandpa."),
('r2b1','ruth',"The internet was real. The price was not. Great company, terrible price."),
('f2b5','finn',"And remember: when a stock falls eighty five percent, it has to go up more than five hundred percent just to get back to even."),
('f2b4','finn',"That's the AI question today. Not is AI real, but are we paying too much for it?"),
('r2b2','ruth',"So own lots of companies, not just the hottest one. Then one bubble can't sink your whole boat."),
('cta11','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', round(c / 17.0 + len(L) * 0.25), 's est')
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 15.5 + len(S) * 0.26 + 3.5), 's est')
