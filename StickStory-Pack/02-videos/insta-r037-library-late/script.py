# Reel r037 – PARABLE "The easiest money you'll ever save is a fee you never pay. One village library explains it." Finn narrates; Tyler (always late), Ruth (string on her finger = reminder).
# Set: cozy village library, tall shelves, rain on the window. Graphics: borrow free, return in 7 days or 1 coin a day late; Tyler's fines 3+5+4 = 12 coins for free books,
# villager 2 never borrows a book again (buys every book), Ruth ties a string 2 days before + leaves the book by the door, twist, real life: autopay at least the minimum + calendar reminders.
# Concept: late fees are avoidable; autopay + reminders. No specific fee amounts claimed. Parable maths only.
R = [
('f01','finn',"The easiest money you'll ever save is a fee you never pay. One village library explains it."),
('f02','finn',"Borrowing a book is free. Bring it back in seven days. Every day late costs one coin."),
('t01','tyler',"Seven days? Easy. I'll remember. Probably."),
('f03','finn',"Tyler forgets. Three coins late. Then five. Then four. Twelve coins in fines, for books that were free."),
('f04','finn',"The second villager is so scared of fines, he never borrows again. He buys every single book instead. His house is now a library."),
('r01','ruth',"Two days before it's due, I tie a string on my finger. And the book waits by my door. I've paid zero fines since forever."),
('f05','finn',"Here's the twist. The books never cost anything. Forgetting did."),
('f06','finn',"In real life, set up autopay for at least the minimum on your bills, and add calendar reminders a few days before each due date. Late fees are the easiest money you'll ever save."),
('cta','finn',"Comment AUTO if you're setting it up today. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'free'), 'name': 'sparkle', 'gain': -16}, {'t': W('f02', 'late'), 'name': 'tick', 'gain': -16},
            {'t': W('t01', 'Probably'), 'name': 'boing', 'gain': -17}, {'t': W('f03', 'Three'), 'name': 'click', 'gain': -16}, {'t': W('f03', 'Twelve'), 'name': 'error', 'gain': -15},
            {'t': W('f04', 'library'), 'name': 'thud', 'gain': -16}, {'t': W('r01', 'string'), 'name': 'pop', 'gain': -16}, {'t': W('r01', 'zero'), 'name': 'powerup', 'gain': -15},
            {'t': W('f05', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f06', 'autopay'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
