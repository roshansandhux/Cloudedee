# fin31 "SUBSCRIBED." – version A: ~2:45 animated short film. Quiet narrator (Finn boy voice) + Otto (a small, cheerful purple octopus who lives
# in the phone; every free trial = one more tentacle wrapped around the hero's wallet; "auto-renew" → Otto) + hero (26) + Ida (librarian, 41 years).
# FACTS: C+R Research (survey of 1,000 US consumers, Apr–May 2022): people guessed ≈ $86/month on subscriptions, itemised spending averaged ≈ $219
#        (≈ $133 more than they thought); 74% said recurring charges are easy to forget; 86% have some on autopay.
# EXAMPLE (fictional services, prices in the usual range): 11 subscriptions = $218.89/mo ≈ $219 (≈ $2,627/yr). He keeps 5 ($62.95), cancels 6 → frees $155.94/mo.
# MATHS (python, monthly compounding, 7%/yr): $150/mo for 30 yrs (age 26 → 56) ≈ $182,996.
import os, soundfile as sf
SEQ = [
(0.6, 'n01', 'nar', "It started with a free trial."),
(0.9, 'n02', 'nar', "Seven days. No commitment. Cancel anytime. He meant to."),
(1.6, 'o01', 'otto', "Hi! I'm Otto. Thanks for subscribing! I'll just hold on to this."),
(0.6, 'y01', 'you', "It's free, though. Right?"),
(0.5, 'o02', 'otto', "For seven days! After that, it's a relationship."),
(1.6, 'n03', 'nar', "Day eight. Fifteen ninety-nine. He didn't notice. That was the whole idea."),
(1.4, 'n04', 'nar', "Then another show. Then music. Then a gym he went to twice. A meal kit. A cloud for his photos. An app to help him relax about money."),
(0.8, 'o03', 'otto', "Every trial is a new arm! I have so many arms now. I'm basically a hug."),
(1.4, 'n05', 'nar', "Each one was small. That was the trick. Nobody gets scared of eleven ninety-nine."),
(2.2, 'n06', 'nar', "One night, a friend asked him how much he spends on subscriptions."),
(0.6, 'y02', 'you', "I don't know. Eighty bucks? Ninety?"),
(1.0, 'n07', 'nar', "Most people guess around eighty-six dollars a month. When they actually add it up, it's about two hundred and nineteen."),
(0.9, 'n08', 'nar', "He added it up. Eleven subscriptions. Two hundred and nineteen dollars. Every month. Over twenty-six hundred a year."),
(0.6, 'y03', 'you', "Otto. How many arms do you have?"),
(0.5, 'o04', 'otto', "Octopuses have eight. I have eleven. I've been busy!"),
(2.4, 'n09', 'nar', "Ida has run the library on his street for forty-one years. Everything in it is free. You just have to bring it back."),
(0.8, 'i01', 'ida', "Subscriptions are like library books, dear. Fine to borrow. Terrible to forget."),
(0.8, 'i02', 'ida', "Ask one question for each one. If it charged you today, would you sign up again?"),
(0.8, 'y04', 'you', "And if the answer is no?"),
(0.5, 'i03', 'ida', "Then it's not a subscription. It's a leak."),
(1.6, 'n10', 'nar', "So he asked. Eleven times. The gym, no. The meal kit, no. Two shows he never watched, no. Two apps, no."),
(0.6, 'o05', 'otto', "Wait. Wait! What about our memories? Day eight? The music?"),
(0.5, 'y05', 'you', "The music stays. And the photos. You can keep five arms."),
(1.6, 'n11', 'nar', "Six cancelled. A hundred and fifty-six dollars a month, back in his pocket."),
(0.7, 'o06', 'otto', "I feel lighter. I hate it."),
(1.4, 'n12', 'nar', "He set up one more automatic payment. A hundred and fifty dollars a month, into an index fund. The only subscription that pays him."),
(1.4, 'n13', 'nar', "Thirty years at seven percent. About a hundred and eighty-three thousand dollars."),
(0.6, 'o07', 'otto', "Can I subscribe to that?"),
(2.0, 'n14', 'nar', "If you'd never sign up for it today, stop paying for it tomorrow."),
(4.2, 'n15', 'nar', "Want the trial tricks, the cancel tricks, and every number? Watch the full video explanation. The link is in the description."),
]
_D = os.path.dirname(os.path.abspath(__file__)); A = []; _t = 0.0
for g, lid, who, text in SEQ:
    _t += g; A.append((round(_t, 2), lid, who, text)); p = f'{_D}/rawA/{lid}.wav'
    _t += sf.info(p).duration if os.path.exists(p) else len(text) / 13
TOTAL = _t
