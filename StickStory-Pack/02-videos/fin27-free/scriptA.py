# fin27 "FREE." – version A: ~3 min animated short film. Quiet narrator (Finn boy voice) + "the Fours" (four tiny price tags that speak in unison) + hero + Mo.
# FACTS: LendingTree 2026 Buy Now, Pay Later report: 47% of BNPL users paid late at least once in the past year (41% in 2025, 34% in 2024).
#        CFPB (Jan 2025): ~63% of BNPL borrowers had several loans at the same time; about 1 in 3 across different lenders.
#        Adobe: Cyber Monday 2025 = biggest BNPL day ever, $1.03 billion online; 2026 season forecast ~$21.3 billion (Nov–Dec).
#        "Pay in 4" = 4 payments, every 2 weeks, first at checkout, usually 0% interest; late fees vary by app (some ~$7–$10, some none).
# EXAMPLE MATHS (python): sneakers $200 (4x$50), headphones $160 (4x$40), concert $240 (4x$60), groceries $100 (4x$25), jacket $120 (4x$30)
#        = $820 total, $205 due every two weeks. Friday: $160 in checking -> one payment bounces -> example $10 late fee + $35 bank fee.
#        Keep paying $205 to yourself every 2 weeks -> 4 Fridays (2 months) = $820.
# (start_sec, id, who, text)   who: nar, four, you, mo
A = [
(0.6, 'n01', 'nar', "Two hundred dollars."),
(3.8, 'n02', 'nar', "Too much. He put the sneakers back."),
(8.6, 'q01', 'four', "Wait! Don't pay two hundred!"),
(12.8, 'q02', 'four', "Pay fifty! Four times! Zero interest!"),
(18.2, 'y01', 'you', "Fifty? That's basically free."),
(22.0, 'n03', 'nar', "Fifty felt small. So he said yes."),
(26.4, 'n04', 'nar', "And it felt so good, he said yes again."),
(31.0, 'q03', 'four', "Headphones? Split it!"),
(34.4, 'q04', 'four', "Concert? Split it!"),
(37.6, 'q05', 'four', "Groceries? Split it!"),
(41.4, 'y02', 'you', "Everything costs fifty bucks now!"),
(45.8, 'n05', 'nar', "Five little plans. Eight hundred and twenty dollars."),
(51.4, 'n06', 'nar', "And every two weeks, they all came back. On the same Friday."),
(58.4, 'q06', 'four', "Knock knock! It's Friday!"),
(62.4, 'n07', 'nar', "Two hundred and five dollars due. He had one hundred and sixty."),
(68.8, 'n08', 'nar', "One payment bounced."),
(72.2, 'n09', 'nar', "A ten-dollar late fee. A thirty-five-dollar bank fee."),
(78.0, 'q07', 'four', "Oopsie! That's not free anymore."),
(82.4, 'y03', 'you', "But it was zero percent..."),
(86.4, 'n10', 'nar', "The interest was zero. The plan was not."),
(91.2, 'n11', 'nar', "Nearly half of these shoppers paid late last year."),
(97.0, 'n12', 'nar', "Down the street, an old shoe shop had a sign. Layaway."),
(102.8, 'o01', 'mo', "Here, you pay first. Then the shoes go home with you."),
(108.6, 'y04', 'you', "That's backwards."),
(111.6, 'o02', 'mo', "No, son. That's forwards. If you can't pay it once, you can't pay it four times."),
(119.6, 'n13', 'nar', "So he made one rule."),
(123.0, 'y05', 'you', "One plan at a time. Only if I could pay it today."),
(128.4, 'q08', 'four', "No more splits? But we're so cute!"),
(132.6, 'n14', 'nar', "Every Friday, a few more of them said goodbye."),
(137.8, 'n15', 'nar', "Six weeks later, the last plan was paid."),
(142.2, 'n16', 'nar', "But he kept the Friday habit. Same money. Paid to himself."),
(148.6, 'n17', 'nar', "Two months later, he bought the next thing in one payment."),
(154.4, 'q09', 'four', "One payment? Who does that?"),
(158.0, 'y06', 'you', "Me."),
(160.8, 'n18', 'nar', "Four small payments are still one big price."),
(168.4, 'n19', 'nar', "Pay it once. Or wait."),
]
