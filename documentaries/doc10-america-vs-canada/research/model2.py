from model import us_tax, ca_tax, FX
def sal(age, a, b, c):
    if age<35: return a+(b-a)*(age-22)/13
    if age<50: return b+(c-b)*(age-35)/15
    return c
E_us=E_ca=T_us=T_ca=0
for age in range(22,65):
    su=sal(age,75000,102000,118000); sc=sal(age,72000,96554,112000)
    t,f,m=us_tax(su); E_us+=su; T_us+=t+f+m
    a,b,c,d=ca_tax(sc); E_ca+=sc; T_ca+=a+b+c+d
print('lifetime earnings US',round(E_us),' CA',round(E_ca),'= USD',round(E_ca/FX))
print('lifetime income+payroll tax (single filer) US',round(T_us),round(T_us/E_us*100,1),'%  CA',round(T_ca),round(T_ca/E_ca*100,1),'% USD',round(T_ca/FX))
# savings 13% of pay at 4% real
def grow(f):
    b=0
    for age in range(22,65): b=b*1.04+.13*f(age)
    return b
bu=grow(lambda a: sal(a,75000,102000,118000)); bc=grow(lambda a: sal(a,72000,96554,112000))
print('portfolio at 65 US',round(bu),' CA',round(bc),'USD',round(bc/FX))
# health US
h=sum(1440+1886 if a<30 else 6850+2000 for a in range(22,65)); print('US health premiums+deductibles 22-65',h, ' medicare B 65-80',round(202.9*12*15))
# estate at 80 (portfolio flat with 4% draw = growth)
roth=bu*.25; k401=bu*.75; tfsa=bc*.3; rrif=bc*.7
print('US: 401k',round(k401),'roth',round(roth),' heirs tax on 401k @24%',round(k401*.24))
# CA final return: RRIF as income, plus pension income ~ 40k, Ontario
def ca_inc_tax(x):
    f=0;lo=0
    for hi,r in [(58523,.14),(117045,.205),(181440,.26),(258482,.29),(1e9,.33)]:
        if x>lo: f+=(min(x,hi)-lo)*r
        lo=hi
    f-=.14*16452
    o=0;lo=0
    for hi,r in [(53891,.0505),(107785,.0915),(150000,.1116),(220000,.1216),(1e9,.1316)]:
        if x>lo: o+=(min(x,hi)-lo)*r
        lo=hi
    o-=.0505*12989; sur=.2*max(0,o-5818)+.36*max(0,o-7446)
    return f+o+sur+900
tx=ca_inc_tax(rrif+40000)-ca_inc_tax(40000)
print('CA: rrif',round(rrif),'tfsa',round(tfsa),' tax on RRIF at death',round(tx),round(tx/rrif*100,1),'%')
eat=.015*(800000-50000); print('EAT on house',eat)
heirs_us=300000+k401*.76+roth; heirs_ca=800000-eat+tfsa+rrif-tx
print('heirs US',round(heirs_us),' CA',round(heirs_ca),'USD',round(heirs_ca/FX))
print('net worth 65 US',round(bu+300000),' CA',round(bc+800000),'USD',round((bc+800000)/FX))
