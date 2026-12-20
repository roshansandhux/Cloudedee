# doc08 – "How Billionaires Insure Their Wealth" (~22 min documentary – owner chose the shorter cut to fit the
# ElevenLabs credits left in Dec 2026; narrator Hope, channel FINN EXPLAINS)
# (id, scene, text, pause-after-seconds). Cold open = owner's hook (verbatim). Chapter card before the line named in CHAPTERS.
# Facts: ../research/sources.md. Recurring FICTIONAL billionaire Julian Crane (portfolio from the owner's brief); every
# number about him is illustrative and labelled on screen. Real examples: Wynn/Le Reve, Bayesian, LA fires, Madoff/SIPC.
# Balanced rule: insurance is only one part of wealth protection; nothing makes a fortune untouchable; no tax-avoidance hype.

LINES = [
# ---------------- COLD OPEN (owner's hook) ----------------
('k01', 'cold1', "Imagine waking up tomorrow with a billion dollars.", .8),
('k02', 'cold1', "You own five mansions, a private jet, a superyacht, and an art collection worth more than an entire neighborhood.", .6),
('k03', 'cold2', "You can afford almost anything.", .5),
('k04', 'cold2', "But you also have more to lose than almost anyone.", .8),
('k05', 'cold3', "A single accident could cost you a hundred million dollars. A lawsuit could threaten your business. A natural disaster could destroy decades of accumulated wealth.", .7),
('k06', 'cold4', "So what do billionaires do?", .6),
('k07', 'cold4', "They build an entire financial defense system around their fortunes.", .5),
('k08', 'cold4', "Specialized insurance companies, private banks, trusts, lawyers and financial advisers all become part of that system.", .6),
('k09', 'cold5', "Because when you have a billion dollars, the game is no longer just about making money.", .6),
('k10', 'cold5', "It's about keeping it.", 1.2),

# ---------------- CH1 THE HIDDEN DANGER OF BEING A BILLIONAIRE ----------------
('a01', 'meet', "To see how that system works, meet Julian Crane. He's fictional, built for this documentary. But every tool protecting him is real.", .45),
('a02', 'meet', "Thirty years ago, Julian started a trucking company with two used trucks. Today, Crane Logistics moves freight across half the country, and Julian is worth one billion dollars.", .5),
('a02b', 'meet', 'Julian is fifty-eight. He still remembers sleeping in the cab of a truck to save the cost of a motel. Today, he sleeps in five different houses.', 0.6),
('a03', 'port', "Six hundred million is his business and stocks. One hundred and eighty million is real estate. One hundred million is cash and bonds.", .45),
('a04', 'port', "Then a fifty-million-dollar superyacht. A thirty-five-million-dollar jet. Twenty-five million in art. And ten million in cars and collectibles.", .7),
('a05', 'danger', "Every one of those assets is also a risk. A house can burn. A yacht can sink. A painting can be torn. And every guest, employee and driver is a possible lawsuit.", .6),
('a05b', 'danger', 'Most people worry about losing their savings. Julian has to worry about losing them in a dozen different ways at once.', 0.6),
('a06', 'two', "One distinction matters for the whole story. Insurance is a contract: you pay a premium, and a company pays for certain losses, up to certain limits, with exclusions.", .45),
('a07', 'two', "Wealth protection is bigger. It includes insurance, but also trusts, companies, hedging and caution. And neither one makes a fortune untouchable.", .9),

# ---------------- CH2 WHY ORDINARY INSURANCE ISN'T ENOUGH ----------------
('b01', 'normal', "An ordinary family buys a homeowners policy, a car policy, and maybe a one-million-dollar umbrella. For Julian, that's almost meaningless.", .5),
('b02', 'gap', "His main house would cost tens of millions to rebuild. Standard policies cap art and jewelry at a few thousand dollars unless they're listed. And if someone sues him, they're suing a billionaire. Juries notice that.", .6),
('b02b', 'gap', 'Lawyers who sue an ordinary driver collect whatever the insurance pays. Lawyers who sue a billionaire know there might be much more behind it.', 0.6),
('b03', 'market', "So a separate corner of the industry exists for people like him: high-net-worth insurance. In the United States, industry estimates put it at around forty billion dollars in premiums a year, dominated by a few specialist insurers.", .45),
('b04', 'market', "Homes can be insured for their real rebuilding cost. Art at agreed values. Liability can stack up to fifty, or even a hundred million dollars. A specialist broker builds the program piece by piece, starting with his homes.", .9),
('b04b', 'market', 'Some of these insurers even send engineers to inspect a house before they cover it, and pay to help prevent the loss in the first place.', 0.6),

# ---------------- CH3 HOW BILLIONAIRES INSURE THEIR MANSIONS ----------------
('c01', 'homes', "Julian owns five homes, worth one hundred and eighty million dollars. But he can't insure a hundred and eighty million.", .45),
('c02b', 'homes', 'The cliffside estate in California. A mountain ranch. A penthouse in New York. A villa in the Caribbean. And a lake house nobody visits anymore. Each one is insured on its own terms.', 0.6),
('c02', 'land', "Much of that value is land, and land doesn't burn. His coastal estate is worth seventy million, but the house itself costs forty million to rebuild. That's the number insurers care about.", .6),
('c03', 'fire', "Now imagine a dry autumn night, with wind tearing down the canyon. By midnight, a wildfire is on the ridge. Some insurers even run private crews that spray fire-blocking gel on insured homes. On this night, the wind wins.", .6),
('c03b', 'fire', 'Embers fly a mile ahead of the flames. They slip under roof tiles and through vents. Within an hour, the house Julian spent six years building is gone.', 0.8),
('c04', 'real', "This isn't far-fetched. In January 2025, the Los Angeles fires destroyed thousands of buildings, including many multimillion-dollar homes. Verisk estimated insured losses of twenty-eight to thirty-five billion dollars.", .6),
('c05', 'claim', "After a big fire, rebuilding costs jump. Julian's rebuild comes in at forty-six million, above his limit. But his policy includes extended replacement cost, up to twenty-five percent more. The house, eight million in belongings, and two years of rent are covered.", .5),
('c06', 'claim', "What's not? A two-hundred-and-fifty-thousand-dollar deductible he chose to lower his premium. Wine that wasn't listed. And the land, now worth less because buyers fear fire.", .5),
('c06b', 'claim', 'Add it all up, and the policy pays more than fifty million dollars. But Julian still loses millions that no policy will ever return.', 0.6),
('c07', 'cost', "In wildfire zones, a policy like this can cost six figures a year, and some insurers have stopped writing them at all. Insurance doesn't make risk disappear. It changes who pays.", 1.0),

# ---------------- CH4 INSURING PRIVATE JETS AND SUPERYACHTS ----------------
('d01', 'jet', "Julian's jet is worth thirty-five million dollars. Insuring the plane itself can cost a fraction of one percent of its value a year. Well over a hundred thousand dollars.", .45),
('d02', 'jet', "But in a crash, the bigger bill is the people. So business jets commonly carry fifty to a hundred million dollars of liability, and large jets often far more. And the insurer cares most about one thing: who is flying.", .7),
('d02b', 'jet', 'Pilot experience, training hours and safety records can change the price, or decide whether the plane is covered at all.', 0.6),
('d03', 'xsec', "Now his superyacht, Aurelia. Sixty meters, fifty million dollars, eighteen crew. Let's cut her open.", .45),
('d04', 'xsec', "The hull and engines face storms, fire and reefs. The crew can be injured at work. Guests can be hurt. Fuel can spill into a protected bay. Liability cover for a single yacht can reach five hundred million dollars.", .6),
('d04b', 'xsec', 'That liability cover is called protection and indemnity. And the art on the walls and the wine in the cellar are often insured separately again.', 0.6),
('d05', 'bayes', "Yachts do sink. In August 2024, the superyacht Bayesian sank in a sudden storm off Sicily, with tragic loss of life. Experts estimated the cost to insurers at at least a hundred and fifty million dollars.", .5),
('d05b', 'bayes', "Insurance can pay for a hull and legal claims. It can't bring anyone back. And that's a limit we'll return to.", 0.9),

# ---------------- CH5 PROTECTING PRICELESS ART AND LUXURY COLLECTIONS ----------------
('e01', 'paint', "In Julian's penthouse hangs Blue Harbor, a fictional painting worth twenty-five million dollars. It's insured at an agreed value, set in advance by an appraisal.", .45),
('e01b', 'paint', "Agreed value means there's no argument afterwards about what it was worth. And because art prices change, the appraisal is updated every few years.", 0.6),
('e02', 'travel', "A museum in Paris borrows it. Crated, packed with sensors, it crosses the Atlantic under nail-to-nail cover, from the moment it leaves his wall until it's back on the nail. At a loading dock, a forklift tilts, and the frame punches through the canvas.", .9),
('e03', 'wynn', "It happens. In 2006, Steve Wynn had agreed to sell Picasso's Le Rêve when he accidentally put his elbow through it. He claimed about fifty-four million dollars in lost value from his insurers at Lloyd's, and the case was settled out of court.", .45),
('e04', 'wynn', "The repair reportedly cost around ninety thousand dollars. The real loss was value.", .6),
('e04b', 'wynn', 'Years later, the restored painting still sold for one hundred and fifty-five million dollars.', 0.6),
('e05', 'repair', "That's what good art insurance covers. For Blue Harbor, two hundred thousand for restoration, and five million for lost value. But not wear and tear, fading, insects, bad restorations, or a painting that turns out to be fake.", 1.0),
('e05b', 'excl', 'The same logic covers his watches, his jewelry, a two-million-dollar wine cellar and a garage of classic cars. Each item listed. Each value agreed.', 0.9),

# ---------------- CH6 HOW MULTIMILLION-DOLLAR LIABILITY INSURANCE WORKS ----------------
('f01', 'night', "Now, protection from people. One rainy night, Julian's son Max runs a red light in a family car. A surgeon is seriously injured and may never operate again.", .6),
('f02', 'suit', "The lawsuit names Max, and the car's owner: Julian. The jury awards thirty-eight million dollars. In 2024, one study counted forty-nine jury verdicts against companies above a hundred million.", .6),
('f02b', 'suit', "She will never earn a surgeon's salary again. Her lawyers ask for a lifetime of lost earnings, medical costs, and pain and suffering.", 0.6),
('f03', 'layers', "Here's Julian's liability tower. At the bottom, his car policy pays one million. Above it, his fifty-million-dollar umbrella pays the next thirty-seven. In the best policies, the lawyers are paid on top.", .45),
('f04', 'layers', "Julian's own bank account pays nothing. This time.", .6),
('f04b', 'why', 'Without that tower, a judgment like this could force a family to sell homes, or hand over part of a business. Some insurers sell personal umbrella limits of up to a hundred million dollars, and very wealthy families stack more layers on top.', 0.6),
('f05', 'why', "But it's getting harder. Umbrella prices are rising fast, and some insurers ask clients to prove their net worth before offering more than five million. The richer the defendant, the bigger the number.", 1.0),

# ---------------- CH7 HOW WEALTHY FAMILIES PROTECT THEMSELVES FROM LAWSUITS ----------------
('g01', 'staff', "Julian employs chefs, drivers, a nanny, guards and a yacht crew. Each is a possible claim, so families buy workers' compensation and employment practices liability for household staff.", .45),
('g01b', 'guests', 'Then the guests. A charity party by the pool, three hundred people, an open bar. Someone slips on wet stone. Or someone leaves drunk and causes a crash, and the host shares the blame.', 0.6),
('g02', 'cyber', "Then cyber. His assistant gets an email that looks exactly like his lawyer's, asking her to wire three point four million dollars. It's a criminal. Personal cyber policies help, but limits for stolen funds are often far smaller. In a 2026 Chubb survey, nearly four in ten wealthy North Americans had no cyber insurance.", .6),
('g03', 'kidnap', "At the very top, there's kidnap and ransom insurance, developed in the Lloyd's market. These policies are usually kept secret, even from the people they cover.", .5),
('g03b', 'kidnap', 'Because if criminals knew a family had one, that family might become a target.', 0.6),
('g04', 'prevent', "But the strongest protection is prevention. Background checks, professional drivers, cameras, two people approving every big transfer. The cheapest claim is the one that never happens.", 1.0),

# ---------------- CH8 WHEN THE WEALTHY CREATE THEIR OWN INSURANCE COMPANIES ----------------
('h01', 'trucks', "Crane Logistics runs nine hundred trucks and pays about twelve million dollars a year in premiums. Its claims usually come in far lower.", .5),
('h01b', 'trucks', "Trucks crash. Cargo is stolen. Drivers get hurt. And every year, the company's finance team notices the same thing.", 0.6),
('h02', 'captive', "So it starts its own insurance company. A captive. Crane Risk is a regulated insurer in Vermont, the largest captive home in the US, with more than seven hundred captives at the end of 2025.", .45),
('h03', 'how', "Crane Logistics pays premiums to Crane Risk, which pays claims up to two million per accident and buys reinsurance above that. In good years, the profit stays in the family's business.", .5),
('h03b', 'how', "The company also gets more control, and it can cover unusual risks that ordinary insurers won't touch. Many of the world's largest companies own at least one captive.", 0.6),
('h04', 'catch', "But a captive needs real capital, actuaries and a regulator. In bad years, the owner pays. And in 2025 the IRS finalized rules targeting small captives used mainly to cut taxes. A captive must be genuine insurance, not a tax shelter in a costume.", 1.0),

# ---------------- CH9 LIFE INSURANCE AND GENERATIONAL WEALTH ----------------
('i01', 'estate', "Then there's the one event no billionaire avoids. From 2026, the US estate tax applies above fifteen million dollars per person, at up to forty percent.", .45),
('i02', 'estate', "With no planning at all, Julian's federal bill could approach three hundred and ninety-four million dollars, generally due in about nine months. Gifts to a spouse or charity can reduce it. But most of his fortune is a company, not cash.", .6),
('i02b', 'liquid', "If the heirs don't have the cash, they might have to sell assets at a bad price, in a hurry. Possibly the company Julian spent thirty years building.", 0.6),
('i03', 'life', "So he buys permanent life insurance that pays two hundred million dollars at his death. Cash arrives fast, so the heirs don't have to sell the company in a hurry.", .45),
('i04', 'ilit', "The policy is owned by an irrevocable trust, so the payout generally stays outside his taxable estate. But he gives up control, and the premiums cost millions a year. Borrow to pay them, and rising rates can turn protection into a drain.", .6),
('i04b', 'gen', 'Done well, life insurance is a bridge. It carries a fortune from one generation to the next, without breaking the thing that created it.', 1.0),

# ---------------- CH10 TRUSTS, HOLDING COMPANIES AND ASSET PROTECTION ----------------
('j01', 'one', "Now imagine the jury had awarded a hundred and twenty million. The tower stops at fifty-one. Who pays the rest?", .6),
('j02', 'boxes', "That's why the wealthy rarely own things directly. Each mansion, the yacht and the jet sit in separate companies. A claim on the yacht usually stays inside the yacht company.", .45),
('j02b', 'boxes', "Separate companies also make it easier to hire crews, manage staff, and sell an asset cleanly. But courts can look through a company that's just a shell, if money is mixed or the rules are ignored.", 0.6),
('j03', 'trust', "Trusts hold assets for heirs, and can release money slowly instead of handing a twenty-two-year-old a fortune overnight.", .45),
('j03b', 'trust', 'When assets are placed in certain trusts, they generally belong to the trust, not to Julian. That can protect them from some future creditors. But it also means giving up control.', 0.6),
('j04', 'limits', "But it must be done before trouble arrives. Move assets after an accident, and a court can undo it. Asset protection is legal when it's early, honest and open. It's not a way to dodge people you've harmed, or taxes you owe.", 1.0),

# ---------------- CH11 INSIDE A BILLIONAIRE'S FAMILY OFFICE ----------------
('l01', 'office', "Someone has to run all this: a family office. Deloitte estimated around eight thousand single-family offices worldwide in 2024, managing about three point one trillion dollars.", .45),
('l02', 'team', "Julian's has about twenty people. Investment managers, accountants, lawyers, a head of security, and a risk manager working with an outside broker.", .45),
('l02b', 'team', "There's even someone whose whole job is managing the staff for five houses, a jet and a yacht.", 0.6),
('l03', 'review', "Once a year, they review every asset and policy. Is the painting appraisal outdated? Is the umbrella still high enough? A gap is rarely found by an adviser. It's found by a claim.", 1.0),
('l03b', 'coord', "The office also plans succession. Who runs the company if Julian can't? Who are the trustees? Do the children understand what they'll inherit, and what comes with it? Running an office like this can cost millions a year. One more premium, paid for fewer surprises.", 1.0),

# ---------------- CH12 WHO INSURES THESE ENORMOUS RISKS? ----------------
('m01', 'chain', "Where does all that claim money come from? Julian's insurer keeps only part of his risk and passes the rest to reinsurers, insurance companies for insurance companies, who pass it on again, to Lloyd's, Bermuda, Zurich and Munich.", .45),
('m01b', 'chain', "By the time it's finished, a single claim on Julian's coastal estate might be paid by dozens of companies on three continents.", 0.6),
('m02', 'size', "By the end of 2025, global reinsurers held a record seven hundred and eighty-five billion dollars of capital, according to Aon. Investors even buy catastrophe bonds that lose money if a specific disaster strikes.", .45),
('m02b', 'size', 'More than twenty-four billion dollars of those bonds were issued in 2025 alone, much of it bought by pension funds.', 0.6),
('m03', 'spread', "Risk is cut into pieces and spread across the world. That's also why a wildfire in California can change insurance prices in Florida.", 1.0),

# ---------------- CH13 WHAT HAPPENS WHEN EVERYTHING GOES WRONG? ----------------
('n01', 'stress', "Now the stress test. One terrible year. January, the fire. March, the stolen three point four million. June, the torn painting. September, a hurricane drives Aurelia onto a reef. November, the hundred-and-twenty-million-dollar verdict.", .5),
('n02', 'stress', "And all year, a recession hits trucking. Crane Logistics shares fall forty percent.", .6),
('n02b', 'tally', "So, which parts of Julian's defense system hold? Let's do the accounting.", 0.6),
('n03', 'tally', "His insurers pay out more than a hundred and twenty million dollars. But Julian still covers deductibles, unlisted items, most of the stolen money, and sixty-nine million dollars of the verdict above his tower.", .5),
('n03b', 'tally', "His houses and yacht sit in separate companies, so they can't simply be seized. But Julian is personally liable, so he settles by paying from his cash and bonds.", 0.6),
('n04', 'crash', "And the biggest loss isn't insured at all. The share crash wipes two hundred and forty million off his net worth. A hedge on part of his shares softened it. Only part.", .6),
('n04b', 'hedge', 'That hedge was a collar. He bought the right to sell some shares at a floor price, and paid for it by giving up gains above a ceiling. Founders rarely hedge everything, because they want to keep control of their company.', 0.6),
('n05', 'end', "Julian ends the year worth around six hundred and eighty million. Still very rich. The insurance did its job. The largest losses came from where insurance doesn't reach.", 1.0),

# ---------------- CH14 WHAT EVEN BILLIONAIRES CANNOT INSURE ----------------
('o01', 'cant', "No insurer pays because your stocks fell or your company made a bad decision.", .45),
('o01b', 'cant', "That's the risk of owning things. Diversification and hedging can soften it. Nothing removes it.", 0.6),
('o02', 'mad', "When Bernard Madoff's fraud collapsed in 2008, wealthy families and charities lost billions. The brokerage protection fund, SIPC, isn't insurance against investment losses, and caps at five hundred thousand dollars per customer.", .5),
('o02b', 'mad', "Many victims had invested through other funds, and weren't covered at all.", 0.6),
('o03b', 'soft', "Many family fortunes don't survive the second or third generation. Rarely because of a fire or a lawsuit. Usually because of conflict and poor preparation.", 0.8),
('o03', 'own', "Insurance won't cover intentional harm, and often not war or punitive damages. Nor a lost reputation, a family torn apart over an inheritance, or the one asset no one can protect forever. Time.", .8),
('o04', 'oldj', "On the terrace of his rebuilt estate, Julian's granddaughter asks what he does for work. These days, he says, mostly he tries not to lose things.", 1.0),

# ---------------- ENDING (owner's ending line) ----------------
('p01', 'end', "Most people spend their lives trying to become wealthy. But once you have built a fortune, an entirely different challenge begins.", 1.0),
('p02', 'end', "Because making money is only half the game.", 1.0),
('p03', 'end', "The other half is making sure you don't lose it.", 1.6),
('p04', 'outro', "Subscribe to Finn Explains for more on the hidden side of money.", 0),
]

CHAPTERS = {
  'a01': (1, 'The Hidden Danger of Being a Billionaire'), 'b01': (2, "Why Ordinary Insurance Isn't Enough"),
  'c01': (3, 'How Billionaires Insure Their Mansions'), 'd01': (4, 'Insuring Private Jets and Superyachts'),
  'e01': (5, 'Protecting Priceless Art and Luxury Collections'), 'f01': (6, 'How Multimillion-Dollar Liability Insurance Works'),
  'g01': (7, 'How Wealthy Families Protect Themselves From Lawsuits'), 'h01': (8, 'When the Wealthy Create Their Own Insurance Companies'),
  'i01': (9, 'Life Insurance and Generational Wealth'), 'j01': (10, 'Trusts, Holding Companies and Asset Protection'),
  'l01': (11, "Inside a Billionaire's Family Office"), 'm01': (12, 'Who Insures These Enormous Risks?'),
  'n01': (13, 'What Happens When Everything Goes Wrong?'), 'o01': (14, 'What Even Billionaires Cannot Insure'),
}
CHAPTER_GAP = 3.4
