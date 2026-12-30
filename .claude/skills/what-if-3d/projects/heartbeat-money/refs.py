"""checks every time like a01@word#2 in the shot files against timings.json"""
import re,json,sys
T={l['id']:[re.sub(r'[^a-z0-9]','',w[0].lower()) for w in l['words']] for l in json.load(open('timings.json'))['lines']}
bad=set()
for f in sys.argv[1:]:
    for m in re.finditer(r"['\"`;| ]([a-m]\d\d)@(\w+)(?:#(\d))?",open(f).read()):
        i,x,n=m[1],m[2],int(m[3] or 1)
        if T.get(i,[]).count(x)<n: bad.add((f,i,x,n,' '.join(T.get(i,[]))))
for b in sorted(bad): print(*b)
