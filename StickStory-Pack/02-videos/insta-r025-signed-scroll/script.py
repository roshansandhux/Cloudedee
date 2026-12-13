# Reel r025 – PARABLE "Why can signing for a friend's loan ruin you? One village loan scroll explains it." Finn narrates; Tyler (asks to co-sign), Ruth.
# Set: village market square at golden hour, lender's table with a long scroll and quill. Graphics: the scroll with 2 signature lines, "just a formality" bubble,
# Tyler's missed payments, the lender knocking on the co-signer's door, credit-book mark, Ruth's alternative (gift what you can afford), twist, real-life card.
# Facts (FTC "Cosigning a Loan FAQs" / required Notice to Cosigner): if the borrower doesn't pay, you may have to pay up to the full amount, plus late fees or
# collection costs; in many states the creditor can collect from you without first trying the borrower; the debt can show up on your credit record.
R = [
('f01','finn',"Why can signing for a friend's loan ruin you? One village loan scroll explains it."),
('f02','finn',"Tyler wants to borrow a hundred coins for a cart. But the lender says: I don't trust you. Get someone to sign with you."),
('t01','tyler',"Come on, buddy. It's just a signature. A formality. You'll never have to pay a thing."),
('f03','finn',"The first villager signs. He doesn't borrow a single coin. He doesn't even ride the cart."),
('f04','finn',"Three months later, Tyler stops paying. And guess whose door the lender knocks on next?"),
('f05','finn',"The signer owes the whole loan, plus late fees. And the missed payments go into his own trust book too."),
('f06','finn',"The second villager says no, and the friendship gets awkward for a week. Then it's fine."),
('r01','ruth',"I never sign. If a friend really needs help, I give what I can afford to lose, and call it a gift."),
('f07','finn',"Here's the twist. Signing doesn't make you a helper. It makes you the backup borrower."),
('f08','finn',"In real life, a co-signer can be on the hook for the full debt, the late fees, and the credit damage. Only sign if you could pay it all yourself."),
('cta','finn',"Comment SIGN if someone ever asked you to co-sign. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'trust'), 'name': 'thud', 'gain': -16}, {'t': W('t01', 'formality'), 'name': 'boing', 'gain': -16},
            {'t': W('f03', 'signs'), 'name': 'marker', 'gain': -15}, {'t': W('f04', 'stops'), 'name': 'error', 'gain': -15}, {'t': W('f04', 'knocks'), 'name': 'thud', 'gain': -14},
            {'t': W('f05', 'whole'), 'name': 'womp', 'gain': -15}, {'t': W('f05', 'trust book'), 'name': 'marker', 'gain': -16}, {'t': W('f06', 'fine'), 'name': 'pop', 'gain': -16},
            {'t': W('r01', 'gift'), 'name': 'sparkle', 'gain': -15}, {'t': W('f07', 'backup'), 'name': 'riser', 'gain': -18}, {'t': W('f08', 'Only sign'), 'name': 'click', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
