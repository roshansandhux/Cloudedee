# fin29 "FEES." – version A: ~3 min animated short film. Quiet narrator (Finn boy voice) + Sip (a tiny, very polite mosquito with a straw
# who drinks 1% from the hero's investment jar every year) + hero + Bea (old beekeeper on his street, 50 years).
# FACTS: ICI 2025: avg index equity mutual fund expense ratio ≈ 0.05% (2024); avg equity mutual fund ≈ 0.40%. SEC Investor Bulletin "How Fees and
#        Expenses Affect Your Investment Portfolio": $100k at 4% for 20 yrs ≈ $208k at 0.25% fee vs ≈ $179k at 1%. 1% = a common all-in fee level (SEC example).
# EXAMPLE MATHS (python, monthly compounding): $500/mo for 40 yrs at 7% ≈ $1,312,407; at 6% (7% − 1% fee) ≈ $995,745 → gap ≈ $316,661 (≈ 24%).
#        1% fee in year 40 ≈ 1% of ≈ $990k ≈ $9,900 ('almost ten thousand a year').
#        at 6.95% (0.05% index fund) ≈ $1,294,124 (gap ≈ $18,283). 1% vs 0.05% = 20× bigger straw. Contributions = $240,000.
# SEQ = (gap_before_sec, id, who, text) → A = (start_sec, id, who, text) computed from the voice lengths in rawA/.   who: nar, sip, you, bea
import os, soundfile as sf
SEQ = [
(0.6, 'n01', 'nar', "He did everything right."),
(1.0, 'n02', 'nar', "Five hundred dollars a month. Into an investment fund. Every month, for forty years."),
(1.0, 'n03', 'nar', "He never looked inside the jar. Why would he? It was growing."),
(2.2, 's01', 'sip', "Oh! Terribly sorry. Don't mind me. I'll only take one percent."),
(0.6, 'y01', 'you', "One percent? That's... nothing."),
(0.5, 's02', 'sip', "Exactly. Nothing. Every year. Forever."),
(1.8, 'n04', 'nar', "One percent doesn't sound like much. But it isn't one percent of his profit. It's one percent of everything. Every single year."),
(1.0, 'n05', 'nar', "His money grew about seven percent a year. Sip took one. A seventh of his growth, gone, before he ever saw it."),
(0.6, 's03', 'sip', "Mm. Vintage."),
(0.8, 'n06', 'nar', "And every sip was money that never got to grow again."),
(2.4, 'n07', 'nar', "One night, he ran it forward. Year ten. Year twenty. Year thirty."),
(1.0, 's04', 'sip', "I've grown. Thank you for noticing."),
(1.0, 'n16', 'nar', "By year forty, Sip was drinking almost ten thousand dollars a year. From one little straw."),
(1.8, 'n08', 'nar', "Without the straw, his jar would hold one point three million dollars at sixty-five. With it? Nine hundred and ninety-six thousand."),
(1.0, 'n09', 'nar', "Three hundred and sixteen thousand dollars. To a mosquito."),
(0.7, 'y02', 'you', "But I never even got a bill!"),
(0.5, 's05', 'sip', "That's the beauty of it, darling. I never send one."),
(2.6, 'n10', 'nar', "Bea has kept bees on his street for fifty years."),
(0.8, 'b01', 'bea', "Every jar has a straw in it, sugar. You can't stop that. But you can choose a smaller straw."),
(0.8, 'b02', 'bea', "Look for the number called the expense ratio. A plain index fund can charge five hundredths of a percent."),
(1.0, 'b03', 'bea', "Bees take a little honey, and the garden grows. Mosquitoes just take."),
(0.9, 'y03', 'you', "Five hundredths? Sip. How big is your straw?"),
(0.5, 's06', 'sip', "Define... big."),
(1.0, 'n11', 'nar', "He checked. One percent. Twenty times bigger."),
(1.4, 'n12', 'nar', "So he moved his money into a simple index fund. Same five hundred dollars. Same forty years."),
(0.6, 's07', 'sip', "Five cents on every hundred dollars? I can't live on that!"),
(0.5, 'y04', 'you', "Then don't."),
(2.2, 'n13', 'nar', "One point two nine million. Almost all of it his."),
(0.6, 's08', 'sip', "I'll just be over here. Being very, very small."),
(2.0, 'n14', 'nar', "Check the straw in your jar. It's the one cost that never sends a bill."),
(4.4, 'n15', 'nar', "Want every number, and the other hidden fees? Watch the full video explanation. The link is in the description."),
]
_D = os.path.dirname(os.path.abspath(__file__)); A = []; _t = 0.0
for g, lid, who, text in SEQ:
    _t += g; A.append((round(_t, 2), lid, who, text)); p = f'{_D}/rawA/{lid}.wav'
    _t += sf.info(p).duration if os.path.exists(p) else len(text) / 13
TOTAL = _t
