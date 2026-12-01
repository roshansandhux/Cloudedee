# Instagram Reel r001 – "Subscription creep" (standalone daily Reel, 9:16, ~35 s). Finn host + Grandma Ruth.
# Facts / sources:
#  - C+R Research subscription survey (2022): people GUESSED about $86/month on subscriptions; the real average was about $219/month.
#  - $219 x 12 = $2,628 a year (checked below).
#  - Free trials that roll into paid plans + quiet price increases are the usual causes (FTC "negative option" guidance).
R = [
('f01','finn',"Quick question. How much do you spend on subscriptions every month?"),
('f02','finn',"Most people guess about eighty six dollars."),
('r01','ruth',"In one big survey, the real average was two hundred nineteen dollars. Every. Single. Month."),
('f03','finn',"That's two thousand six hundred twenty eight dollars a year! For apps I forgot I had!"),
('r02','ruth',"Free trials turn into paid plans, and prices go up quietly. That's subscription creep."),
('f04','finn',"Here's the fix. Open your bank app, search the word monthly, and list every subscription."),
('f05','finn',"Didn't use it last month? Cancel it. You can always sign up again."),
('r03','ruth',"And set a reminder one day before every free trial ends."),
('cta','finn',"Follow Finnomics for a new money tip every day! Not financial advice. I'm fourteen."),
]
if __name__ == '__main__':
    assert 219 * 12 == 2628
    c = sum(len(x[2]) for x in R); print(len(R), 'lines', c, 'chars ≈', round(c / 15.5 + len(R) * 0.26 + 3), 's')
