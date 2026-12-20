# doc09 – "How Do Billionaires Actually Pay for Things?" (~22 min documentary – sized to the ElevenLabs credits left
# in Dec 2026; owner's brief asked 30–35 min; narrator Hope, channel FINN EXPLAINS, video only)
# (id, scene, text, pause-after-seconds). Cold open = owner's hook (verbatim). Ending = owner's ending (verbatim).
# Facts: ../research/sources.md. Recurring FICTIONAL billionaire Alexander Hale ($10B portfolio + loan simulation from
# the owner's brief, labelled "FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS"). Real, tagged examples: Fedwire stats,
# Centurion card, Musk/Twitter financing 2022, Ellison pledged Oracle shares (2026 proxy), Redstone 2008, Archegos 2021,
# IC3 2024 BEC, ProPublica 2021. Balanced rule: borrowing is never free money; not every billionaire does this.

LINES = [
# ---------------- COLD OPEN (owner's hook) ----------------
('k01', 'cold1', "Imagine you're worth ten billion dollars.", .7),
('k02', 'cold1', "You wake up in the morning and decide to buy a private jet.", .5),
('k03', 'cold2', "The price? Seventy million dollars.", .8),
('k04', 'cold2', "But there's a problem.", .6),
('k05', 'cold3', "Most of your wealth is tied up in companies, stocks and real estate. You don't actually have ten billion dollars sitting in your bank account.", .7),
('k06', 'cold4', "So what do you do? Do you sell your shares? Swipe a special credit card? Or call someone who can arrange seventy million dollars before lunch?", .7),
('k07', 'cold5', "The world's richest people often use an entirely different financial system from the one you and I use every day.", .5),
('k08', 'cold5', "And understanding how it works reveals one of the biggest differences between having money and being wealthy.", 1.2),

# ---------------- CH1 BUYING A $70 MILLION PRIVATE JET ----------------
('a01', 'meet', "Meet Alexander Hale. He's fictional, built for this documentary. The tools he uses are real.", .45),
('a02', 'meet', "Twenty years ago, he founded a software company from a rented garage. Today he still owns most of it, and on paper, he's worth ten billion dollars.", .5),
('a02b', 'meet', 'He has a house by the ocean in California, an apartment in London, a ranch in Montana, and a calendar booked fifteen minutes at a time.', 0.5),
('a03', 'morning', "It's seven in the morning. His coffee is already made. His driver is already waiting. And on his tablet is a message from an aircraft broker: the jet he wanted is available. Seventy million dollars. The seller wants an answer by Friday.", .6),
('a04', 'morning', "For you, a big purchase starts with one question: do I have the money? For Alexander, that question has a surprising answer.", .9),
('a05', 'fly', "He flies two or three times a week, between offices in three countries. For him, a jet isn't only a luxury. It buys back time. But it still has to be paid for.", 0.9),
('a91', 'tour', 'Before we follow the money, look at the life it has to pay for. Four homes, each with staff. A company with thousands of employees. A charitable foundation. Two children at university abroad.', 0.5),
('a92', 'tour', 'Every one of those sends bills. Some arrive every month. Some arrive once a decade, and cost more than most people earn in a lifetime.', 0.5),
('a93', 'tour', "And today, he wants to add a jet. To understand how he'll pay for it, we first have to look at what his ten billion dollars really is.", 0.9),

# ---------------- CH2 WHY BILLIONAIRES DON'T HAVE BILLIONS IN CASH ----------------
('b01', 'split', "Here's what his ten billion dollars is actually made of.", .4),
('b02', 'split', "Six and a half billion is his stake in his own company. Two billion is in public stocks. One billion is real estate. Four hundred and fifty million is in other investments.", .5),
('b03', 'split', "And cash? Fifty million dollars. Half of one percent of his fortune.", .8),
('b04', 'why', "That isn't unusual. Wealth like his was built by owning things that grow, and cash doesn't grow. After inflation, money sitting in a bank account slowly shrinks.", .5),
('b05', 'why', "So the richest people in the world are often asset-rich and, by their standards, cash-poor. Their fortune is a number on a statement, not a pile of money in a vault.", .5),
('b07', 'busy', 'Even the cash he does have is busy. Some is set aside for taxes. Some for staff at his homes. Some for promises he has already made to investment funds.', 0.5),
('b08', 'busy', 'Spending it all on a jet would leave him with nothing for emergencies. And people with billions still have emergencies.', 0.5),
('b06', 'jet50', "Alexander has fifty million in cash. The jet costs seventy. Even a billionaire can't simply pay for it from his checking account.", .9),
('b91', 'paper', "Here's a strange truth. Alexander's fortune changes every second the stock market is open. On a good day, he gets a hundred million dollars richer without doing anything. On a bad day, he loses it.", 0.5),
('b92', 'paper', "Rich lists count shares at today's price. But if he tried to sell billions of dollars of his own company at once, the price would fall as he sold. Part of that fortune would vanish on the way to the bank.", 0.5),
('b93', 'paper', "And founders often can't sell freely anyway. Company insiders may only trade in certain windows, and their sales are disclosed publicly, where investors watch every move.", 0.9),

# ---------------- CH3 WHAT BILLIONAIRE BANK ACCOUNTS LOOK LIKE ----------------
('c01', 'accts', "So where does his money actually live? Not in one account. In dozens.", .4),
('c02', 'accts', "There are operating accounts for paying bills. Brokerage accounts holding his stocks. Accounts for each property company, each trust, each household. And money spread across several banks and more than one country.", .5),
('c02b', 'accts', 'A single month of statements for his family can run to hundreds of pages, and a team of accountants checks every line.', 0.5),
('c03', 'tbill', "Much of his cash isn't even really cash. It's parked in money market funds and short-term Treasury bills, earning interest, ready to become spendable money within a day or two.", .5),
('c04', 'fdic', "A normal bank account is insured up to two hundred and fifty thousand dollars. Alexander has far more than that, so his advisers spread it out and keep much of it in government debt instead.", .5),
('c05', 'liquid', "The word that matters here is liquidity: how fast something can become money you can spend. His company stake is worth billions, but turning it into cash could take months, and could move the share price.", .9),
('c06', 'layers', 'Think of his fortune as layers. On top, cash and Treasury bills, available today. Then public stocks, sellable within days. Then real estate, months. And at the bottom, his company, which could take years to sell without crushing its value.', 0.5),
('c07', 'fx', 'He also keeps money in several currencies: dollars, euros, Swiss francs. He owns homes and pays people in more than one country, and every currency move changes what his money is worth.', 0.9),
('c91', 'ladder', 'Many wealthy families also follow a quiet rule: keep enough safe money to cover two or three years of spending, no matter what the markets do.', 0.5),
('c92', 'ladder', "For Alexander, that's the fifty million. It isn't there for buying jets. It's there so he never has to sell a single share in a panic.", 0.9),

# ---------------- CH4 INSIDE THE WORLD OF PRIVATE BANKING ----------------
('d01', 'pbank', "At eight-fifteen, Alexander makes one phone call. Not to a call center. To his private banker.", .5),
('d02', 'pbank', "Private banking is a different world. Many private banks only take clients with millions of dollars to invest, and the largest clients get a whole team: a relationship manager, lenders, investment specialists, tax and estate experts.", .5),
('d03', 'pbank2', "The bank isn't being generous. It earns fees on the investments it manages, interest on the loans it makes, and it hopes to bank the family for generations.", .5),
('d04', 'pbank2', "For Alexander, the value is speed. One call, and a team starts working on how to fund a seventy-million-dollar jet without forcing him to sell anything.", .9),
('d05', 'pbank3', 'Private bankers also do things ordinary banks rarely do: lend against art, arrange financing for yachts and planes, and set up accounts for children, trusts and charities.', 0.5),
('d06', 'pbank3', "But it isn't magic. The bank still checks where his money comes from, still runs anti-money-laundering checks, and still expects to be paid back. With interest.", 0.9),
('d91', 'pbank4', 'Private banks compete hard for clients like him. Some offer lower loan rates to clients who keep large investment accounts with them. In wealth management, everything is a relationship.', 0.5),
('d92', 'pbank4', "And relationships cut both ways. If the bank believes a client's risk has grown, it can cut his credit, ask for more collateral, or quietly end the relationship.", 0.5),
('d93', 'pbank4', "Behind the polished offices, it's still a business deciding whom to lend to, and how much.", 0.9),

# ---------------- CH5 DO BILLIONAIRES USE CREDIT CARDS? ----------------
('e01', 'coffee', "Before that, he stops for coffee. And yes, he pays with a credit card, like everyone else.", .4),
('e02', 'auth', "Tap the card, and in about two seconds a message races from the terminal to a payment network, to the bank that issued the card, and back. Approved.", .5),
('e02b', 'auth', 'For everyday spending, the wealthy use cards for the same reasons you might: convenience, travel perks, and a record of every purchase for the accountants.', 0.5),
('e03', 'black', "Some wealthy people carry invitation-only cards. The best known, American Express's Centurion card, reportedly costs ten thousand dollars to join and five thousand dollars a year.", .5),
('e04', 'npsl', "These cards often have no preset spending limit. That doesn't mean unlimited. Every purchase is still approved or declined based on spending history, payment history and financial resources. And many are charge cards, so the balance is due in full.", .6),
('e05', 'fees', "Could Alexander put the jet on a card? Almost certainly not. Card payments cost sellers roughly two to three percent in fees. On seventy million dollars, that's well over a million dollars. No jet seller wants that.", .5),
('e06', 'fees', "Cards are for the small stuff. The big money moves a different way.", .9),
('e07', 'decline', "And even a billionaire's card can be declined. Fraud systems flag unusual purchases, and they don't know, or care, who you are.", 0.9),
('e91', 'perks', 'So why do the wealthy bother with fancy cards at all? Partly convenience: airport lounges, travel help, a concierge who can find a table at a fully booked restaurant.', 0.5),
('e92', 'perks', "And partly status. A card most people can't get says something before you say anything.", 0.5),
('e93', 'perks', "But for real money, the card in Alexander's wallet matters far less than the banker on his phone.", 0.9),

# ---------------- CH6 HOW MULTIMILLION-DOLLAR WIRE TRANSFERS WORK ----------------
('f01', 'wire', "Big purchases are paid by wire transfer. In the United States, the backbone is Fedwire, run by the Federal Reserve.", .5),
('f02', 'wire', "In 2024, Fedwire moved about two hundred and ten million payments, worth over one quadrillion dollars. On an average business day, roughly four and a half trillion dollars.", .5),
('f03', 'wire2', "The average payment was more than five million dollars. And once it settles, it's final. There's no chargeback, no dispute button, no undo.", .6),
('f04', 'verify', "That's why banks are careful with big wires. They verify the client's identity, call back on a known phone number, and often need a second approval. Large cash deposits trigger government reports.", .5),
('f04b', 'verify', "For a seventy-million-dollar purchase, his office may call the seller's bank directly to confirm the account number. One wrong digit, or one fake email, could send millions to a stranger.", 0.5),
('f03b', 'verify', "Alexander's seven-million-dollar deposit on the jet leaves his account at ten in the morning, and lands at the escrow agent's bank minutes later.", 0.6),
('f05', 'fraud', "Criminals know this too. In 2024, the FBI recorded about two point seven billion dollars lost to business email compromise: fake emails telling someone to send a wire to the wrong account.", .5),
('f06', 'swift', "Sending money abroad adds another layer: messages over the SWIFT network, and correspondent banks passing the money along, often converting currencies on the way.", .9),
('f07', 'swift', 'An international wire can take a day or more, and every bank in the chain may check it again.', 0.9),
('f91', 'wirepath', "Let's follow one wire. Alexander's office logs in to the bank's secure system. Two people approve the payment. The bank checks the account, the amount, and the sanctions lists.", 0.5),
('f92', 'wirepath', "Then it sends the payment through Fedwire. The Federal Reserve moves the money between the two banks' accounts at the Fed, and the receiving bank credits the escrow account.", 0.5),
('f93', 'wirepath', 'Minutes later, a confirmation number arrives. Seven million dollars has crossed the country, and nobody touched a single bill.', 0.9),

# ---------------- CH7 HOW THE RICH BORROW AGAINST THEIR STOCKS ----------------
('g01', 'sbl', "By nine-thirty, his banker has a plan. Alexander won't sell his stocks. He'll borrow against them.", .5),
('g02', 'sbl', "It's called a securities-backed loan. He pledges two hundred million dollars of investments as collateral, and the bank lends him seventy million.", .5),
('g03', 'sbl2', "He keeps owning the shares. If they rise, he still benefits. He pays interest, and in this example, five percent a year. That's three and a half million dollars, every year, until the loan is repaid.", .5),
('g03b', 'sbl2', "Why do banks like these loans? They're backed by assets the bank can sell quickly, which makes them some of the safest loans it can make. And they keep the client's investments at that bank.", 0.5),
('g04', 'ltv', "Banks only lend part of what the collateral is worth. That share is called the loan-to-value ratio. Here, it's thirty-five percent.", .5),
('g05', 'ltv', "Regulators warn that rates can change, and that if the investments fall, the bank can demand more collateral, or sell the shares, sometimes without notice. We'll come back to that.", .5),
('g05b', 'ltv', "There are rules, too. These loans usually can't be used to buy more stocks. They're meant for things like houses, taxes, or a jet.", 0.5),
('g06', 'ellison', "This isn't just theory. Oracle's 2026 proxy statement says Larry Ellison had pledged about four hundred and thirteen million Oracle shares to secure personal loans for outside business ventures.", .9),
('g91', 'sblmath', "Why is this attractive? Imagine his pledged investments grow seven percent a year, while the loan costs five. On paper, he's two percent ahead. That's the bet.", 0.5),
('g92', 'sblmath', 'But if the investments grow only three percent, the loan is costing him money. And if they fall, he loses twice: on the investments, and on the interest.', 0.5),
('g93', 'sblmath', "Borrowing doesn't create wealth. It magnifies whatever happens next, in both directions.", 0.9),

# ---------------- CH8 BUYING MANSIONS WITHOUT SELLING INVESTMENTS ----------------
('h01', 'mansion', "At eleven, Alexander's real estate adviser calls. The oceanfront house next to his is for sale. Forty million dollars.", .5),
('h02', 'mansion', "He could pay cash. But wealthy buyers often take a mortgage anyway, even at a high rate, because their own money might earn more invested elsewhere.", .5),
('h03', 'escrow', "Either way, the money doesn't go straight to the seller. It goes into escrow: a neutral third party holds it until the title is clean and every condition is met. Only then does ownership change hands.", .5),
('h03b', 'escrow', "Before the money moves, lawyers search the property's history, inspectors check the house, and a title insurer guarantees nobody else has a claim on it.", 0.5),
('h04', 'llc', "And the buyer often isn't Alexander at all. It's a company or a trust he controls. That can add privacy, simplify inheritance, and keep each property's risks separate.", .9),
('h05', 'llc', 'So many luxury homes are bought this way that US regulators have required title companies in some cities to report who is really behind companies making all-cash purchases.', 0.9),
('h91', 'carry', 'Owning a forty-million-dollar house also has costs most buyers forget. Property tax alone can run to hundreds of thousands of dollars a year. Then insurance, staff, security and repairs.', 0.5),
('h92', 'carry', "A rough rule many advisers use: expect to spend one to two percent of a home's value every year just to keep it up. For this house, that's four to eight hundred thousand dollars a year, before anyone even lives in it.", 0.9),

# ---------------- CH9 HOW PRIVATE JETS AND SUPERYACHTS ARE PURCHASED ----------------
('i01', 'jetbuy', "Now, the jet. There's a deposit, a purchase agreement, and an inspection that can take weeks.", .45),
('i02', 'jetbuy', "Then the closing. Many US aircraft deals close through escrow agents in Oklahoma City, home of the FAA's aircraft registry. They check for liens, receive the wire, and file the bill of sale.", .5),
('i02b', 'jetbuy', 'The deal can also include pilot training, a maintenance plan, and a decision about which country the plane will be registered in.', 0.5),
('i03', 'jetrun', "And the price is just the entry ticket. Pilots, hangar, fuel and maintenance can cost a large jet's owner several million dollars a year.", .6),
('i03b', 'jetrun', 'Many owners also finance aircraft with specialist lenders, using the jet itself as collateral, much like a mortgage on a house.', 0.6),
('i04', 'yacht', "Next year, he wants a hundred-million-dollar superyacht. A new one isn't bought in a day. It's built over years, paid in stages: a deposit, then payments as the hull, engines and interior are finished.", .5),
('i05', 'yacht', "Smart buyers ask for a refund guarantee from the shipyard's bank, in case the yard fails halfway through.", .5),
('i05b', 'yacht', 'Some owners finance yachts too, but lenders are cautious. Yachts can lose value fast, and they can literally sail away.', 0.5),
('i06', 'yachtrun', "Then comes the bill nobody advertises. A common rule of thumb says running a superyacht costs about ten percent of its price every year. Crew, fuel, docking, insurance. Ten million dollars a year, just to own it.", .9),
('i91', 'depreciate', "And both lose value. A new private jet can lose a large share of its price in its first years. Most yachts do too. These aren't investments. They're very expensive tools, and very expensive pleasures.", 0.5),
('i92', 'depreciate', "That's one reason some wealthy people don't own them at all. They buy flight hours through fractional ownership or jet cards, and charter yachts for a few weeks a year.", 0.5),
('i93', 'depreciate', 'Alexander buys anyway. For him, time is worth more than the cost. But even he gets a spreadsheet showing exactly what that time costs.', 0.9),

# ---------------- CH10 HOW BILLIONAIRES BUY ENTIRE COMPANIES ----------------
('j01', 'deal', "By afternoon, Alexander is looking at something much bigger: a rival company. Price, two billion dollars.", .5),
('j02', 'deal', "Nobody buys a company like that from a bank account. A deal like this is usually stacked: his own money, money from co-investors, and loans, often secured by the company being bought.", .5),
('j02b', 'deal2', "The bank studies the rival company's profits, because those profits will have to repay the debt. Private equity firms do this every day. It's called a leveraged buyout, and the company being bought often ends up carrying much of the debt used to buy it.", 0.5),
('j03', 'musk', "The most famous recent example is Elon Musk buying Twitter for forty-four billion dollars in 2022. His filings showed bank loans, his own equity, and at first a twelve-and-a-half-billion-dollar loan backed by Tesla shares.", .5),
('j04', 'musk', "That margin loan was later dropped. He brought in outside investors and sold billions of dollars of Tesla stock instead. Even the richest people end up selling sometimes.", .9),
('j05', 'musk', "The lesson: when the price reaches billions, even the richest buyers rely on other people's money.", 0.9),
('j91', 'dealroom', "Alexander's deal would take months. Lawyers, accountants and bankers check the target's contracts, debts and lawsuits. It's called due diligence, and it can cost millions, even if the deal falls apart.", 0.5),
('j92', 'dealroom', 'Regulators may have to approve it. And when the money finally moves, billions can settle in a single day, through the same wire system that carried his jet deposit.', 0.9),

# ---------------- CH11 THE PEOPLE WHO MANAGE THEIR DAILY SPENDING ----------------
('l01', 'fo', "So who actually pays Alexander's bills? Not Alexander.", .4),
('l02', 'fo', "Like many ultra-wealthy families, he has a family office: a private company that runs his money. Deloitte estimated there were over eight thousand single-family offices worldwide in 2024.", .5),
('l03', 'fo2', "Accountants pay staff and property taxes. Lawyers review every contract. Investment managers handle the portfolio. Someone tracks how much cash is needed, in which currency, in which country, next week.", .5),
('l04', 'dinner', "When Alexander finishes dinner at a restaurant, he may sign a card slip. But the jet, the house, the yacht and the salaries are paid by people he barely sees, through approvals he signs with a click.", .9),
('l05', 'fo3', "A good family office also says no. If Alexander wants to buy a painting at an auction tonight, someone checks where the money will come from, and what it does to the family's cash plan.", 0.5),
('l06', 'fo3', "That job matters more than it sounds. In 2021, one family office's borrowing turned into one of Wall Street's most expensive blowups. We'll get there.", 0.9),
('l91', 'fostaff', "Running a family office isn't cheap. A full office with its own investment team can cost millions of dollars a year. That's why smaller fortunes often share a multi-family office instead.", 0.5),
('l92', 'fostaff', 'In return, the family gets one view of everything: every account, every property, every bill, in one place. For Alexander, that single view is how he knows what he can really spend.', 0.9),

# ---------------- CH12 THE TAX ECONOMICS OF BORROWING VERSUS SELLING ----------------
('m01', 'tax', "Why borrow at all, when he could just sell some stock? Because selling has a price too.", .4),
('m02', 'tax', "Alexander's shares cost him almost nothing. Selling seventy million dollars of them could mean a federal tax bill of around sixteen million dollars, at a top rate of twenty percent plus a three point eight percent investment tax.", .5),
('m02b', 'tax', 'Sixteen million dollars, gone in a single afternoon, just to turn shares into cash.', 0.5),
('m03', 'tax2', "A loan isn't income, so borrowing doesn't trigger that tax. Instead, he pays interest. Three and a half million a year. Over five years, that's more than the tax would have been.", .5),
('m03b', 'rates', 'And interest rates change the math. When rates were near zero, borrowing was cheap. At five, six or seven percent, it gets expensive fast.', 0.5),
('m04', 'bbd', "So why do it? Some families hold their shares until death. Under US rules, heirs usually receive inherited assets at their value on the day of death, so the gain built up during a lifetime is never taxed as income. Estate tax may still apply.", .5),
('m05', 'bbd', "Critics call it buy, borrow, die. ProPublica's 2021 investigation into leaked tax data made the phrase famous. Defenders say it's legal and that the loans still have to be repaid.", .5),
('m06', 'bbd2', "Either way, it isn't free money. It's a bet that the investments grow faster than the interest, and the loan, and the risk, are always there.", .9),
('m07', 'bbd2', 'And not every billionaire does this. Many sell shares regularly, pay enormous tax bills, or give much of their wealth away.', 0.9),
('m91', 'taxother', "There's another side to the tax story. Some billionaires do sell, and pay enormous amounts. In 2021, Elon Musk said he would pay over eleven billion dollars in taxes that year, largely after selling Tesla shares and exercising stock options.", 0.5),
('m92', 'taxother', 'And countries treat all this differently. Rules on capital gains, inheritance and borrowing vary widely, and they change. What works in one country, or one year, may not work in the next.', 0.9),

# ---------------- CH13 WHAT HAPPENS WHEN THEIR INVESTMENTS CRASH? ----------------
('n01', 'crash', "Six months later, the market falls. Alexander's pledged investments drop twenty percent.", .5),
('n02', 'crash', "Two hundred million becomes one hundred and sixty. The loan is still seventy. His loan-to-value jumps from thirty-five percent to almost forty-four.", .5),
('n03', 'call', "Here, he still has a ninety-million-dollar cushion. But if the bank's limit were forty percent, he'd get a call: add collateral, or repay part of the loan, often within days. Otherwise, the bank sells.", .6),
('n03b', 'call', "And the bank decides what counts as collateral, and what it's worth. In a panic, it can tighten its rules exactly when the client needs them loose.", 0.6),
('n04', 'spiral', "And forced selling can feed on itself. Selling pushes prices lower, which triggers more selling.", .5),
('n05', 'redstone', "In 2008, as media stocks crashed, Sumner Redstone's holding company sold two hundred and thirty-three million dollars of CBS and Viacom shares to meet the terms of its loans.", .5),
('n06', 'archegos', "In 2021, Archegos, the family office of investor Bill Hwang, collapsed after failing to meet margin calls. Banks lost more than ten billion dollars. Credit Suisse alone lost five and a half billion.", .9),
('n07', 'calm', "Alexander gets through his crash. His loan was small compared to his collateral, and he had cash to spare, so he never has to sell. That's the plan working as intended.", 0.5),
('n08', 'calm', "Leverage rarely ruins the wealthy in a normal year. It ruins them in the one year that isn't normal.", 0.9),
('n91', 'lesson', "Notice what these stories have in common. The problem wasn't spending. It was borrowing against assets that could fall fast, especially a single stock.", 0.5),
('n92', 'lesson', 'Diversified collateral, small loans and spare cash let a crash pass without a forced sale. Concentration and heavy borrowing turn a bad week into a disaster.', 0.9),

# ---------------- CH14 HOW MUCH MONEY IS ACTUALLY AVAILABLE TO SPEND? ----------------
('o01', 'avail', "So how much can Alexander actually spend? Not ten billion.", .4),
('o02', 'avail', "His fifty million in cash, plus what banks will lend against assets they trust. His public stocks might support hundreds of millions in loans. His private company shares, much less.", .5),
('o02b', 'avail', 'Banks lend generously against cash, bonds and big, widely traded stocks. Against one concentrated stock, they lend less. Against a private company, sometimes nothing at all.', 0.5),
('o02c', 'avail', 'Many fortunes on rich lists would shrink a lot if they had to be turned into cash on a single day.', 0.5),
('o03', 'avail2', "And every borrowed dollar has a cost and a deadline. The smartest wealthy families keep years of spending in safe, liquid assets, so a bad market never forces them to sell at the bottom.", .5),
('o03b', 'avail2', 'Some keep credit lines open that they never use, just so the money is there if a crisis comes.', 0.5),
('o04', 'avail2', "That's the real luxury. Not unlimited money. Never being forced to sell.", .9),
('o91', 'avail3', "Let's do Alexander's real math. Fifty million in cash. A bank might lend up to half the value of his two billion in public stocks, at least on paper. His advisers would never let him borrow anywhere near that.", 0.5),
('o92', 'avail3', 'Realistically, he might keep his total borrowing to a few hundred million, so that no crash can ever force a sale. So a man worth ten billion dollars might comfortably spend a few hundred million on big purchases.', 0.5),
('o93', 'avail3', 'Still an enormous number. But not ten billion. Not even close.', 0.9),
('o05', 'night', "At midnight, Alexander's day ends. He bought a jet, bid on a house, ordered a yacht, and started talks on a two-billion-dollar company. He never touched a pile of cash.", 0.9),

# ---------------- ENDING (owner's ending line) ----------------
('p01', 'end', "When most people want to buy something, they ask themselves how much money they have.", .8),
('p02', 'end', "When the world's wealthiest people want to buy something, they may ask an entirely different question.", .8),
('p03', 'end2', "How much money can their wealth give them access to?", 1.0),
('p04', 'end2', "And that is the difference between having money and having financial power.", 1.6),
('p05', 'outro', "Subscribe to Finn Explains for more on the hidden side of money.", 0),
]

CHAPTERS = {
  'a01': (1, 'Buying a $70 Million Private Jet'), 'b01': (2, "Why Billionaires Don't Have Billions in Cash"),
  'c01': (3, 'What Billionaire Bank Accounts Look Like'), 'd01': (4, 'Inside the World of Private Banking'),
  'e01': (5, 'Do Billionaires Use Credit Cards?'), 'f01': (6, 'How Multimillion-Dollar Wire Transfers Work'),
  'g01': (7, 'How the Rich Borrow Against Their Stocks'), 'h01': (8, 'Buying Mansions Without Selling Investments'),
  'i01': (9, 'How Private Jets and Superyachts Are Purchased'), 'j01': (10, 'How Billionaires Buy Entire Companies'),
  'l01': (11, 'The People Who Manage Their Daily Spending'), 'm01': (12, 'Borrowing vs Selling: The Tax Economics'),
  'n01': (13, 'What Happens When Their Investments Crash?'), 'o01': (14, 'How Much Money Is Actually Available?'),
  'p01': (15, 'The Difference Between Money and Wealth'),
}
CHAPTER_GAP = 3.4
