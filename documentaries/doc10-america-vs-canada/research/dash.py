# Dashboard keyframes for the two on-screen dashboards (local currency, today's dollars). Illustrative, from model.py/model2.py.
import json
from model import us_tax, ca_tax
from model2 import sal
def su(a): return sal(a,75000,102000,118000)
def sc(a): return sal(a,72000,96554,112000)
def cum(age):
    tu=tc=iu=ic=0
    for a in range(22,min(age,65)):
        t,f,m=us_tax(su(a)); tu+=t+f+m
        x=ca_tax(sc(a)); tc+=sum(x)
        iu=iu*1.04+.13*su(a); ic=ic*1.04+.13*sc(a)
    return tu,tc,iu,ic
def bal(P,r,n,k):  # balance after k monthly payments
    i=r/12; pm=P*i/(1-(1+i)**-n); return P*(1+i)**k-pm*((1+i)**k-1)/i
def mort(age):
    k=max(0,(age-31)*12)
    us=bal(240000,.0715,360,k) if k<360 else 0
    ca=bal(640000,.0484,300,k) if k<300 else 0
    return us,ca
def car(age):
    k=(age-30)*12
    if k<0 or k>=72: return 0,0
    return bal(49156,.07,72,k),bal(66208,.07,72,k)
K={}
def kf(lid,U,C): K[lid]={'U':U,'C':C}
z=dict(age=0,sal=0,bank=0,tax=0,debt=0,inv=0,net=0,fam=1)
kf('a04',dict(z),dict(z))
kf('b09',dict(z,bank=-3218,net=-3218),dict(z))
kf('c05',dict(z,age=17,bank=34182,net=34182),dict(z,age=17,bank=59689,net=59689))
kf('c11',dict(z,age=5,bank=-13818,net=-13818),dict(z,age=5,bank=40689,net=40689))
kf('c15',dict(z,age=18,bank=-13818,inv=10800,net=-3018),dict(z,age=18,bank=40689,inv=12960,net=53649))
z2=dict(age=18,sal=0,bank=0,tax=0,debt=0,inv=0,net=0,fam=0)
kf('d01',dict(z2,inv=10800,net=10800),dict(z2,inv=12960,net=12960))
kf('d05',dict(z2,sal=5492,tax=420,bank=5072,inv=10800,net=15872),dict(z2,sal=7040,tax=325,bank=6715,inv=12960,net=19675))
kf('e03',dict(z2,age=19,sal=5492,tax=420,bank=5072,net=5072),dict(z2,age=19,sal=7040,tax=325,bank=6715,net=6715))
kf('e07',dict(z2,age=22,sal=5492,tax=840,bank=2000,debt=27000,net=-25000),dict(z2,age=19,sal=7040,tax=325,bank=6715,net=6715))
kf('e09',dict(z2,age=22,sal=5492,tax=840,bank=2000,debt=27000,net=-25000),dict(z2,age=22,sal=7040,tax=650,bank=3000,debt=30000,net=-27000))
def at(age,bank_u=15000,bank_c=15000,salary=True,carflag=True,house=True,extra_u=0,extra_c=0):
    tu,tc,iu,ic=cum(age); mu,mc=mort(age) if house and age>=31 else (0,0); cu,cc=car(age) if carflag else (0,0)
    su_=0 if age>=65 else round(su(age)) if salary else 0; sc_=0 if age>=65 else round(sc(age)) if salary else 0
    sl_u=max(0,27000-27000*(age-22)/10) if age<32 else 0; sl_c=max(0,30000-30000*(age-22)/10) if age<32 else 0
    hu=300000 if house and age>=31 else 0; hc=800000 if house and age>=31 else 0
    du=mu+cu+sl_u; dc=mc+cc+sl_c
    U=dict(age=age,sal=su_,bank=bank_u,tax=round(tu)+840,debt=round(du),inv=round(iu),net=round(bank_u+iu+hu-du+extra_u),fam=0)
    C=dict(age=age,sal=sc_,bank=bank_c,tax=round(tc)+650,debt=round(dc),inv=round(ic),net=round(bank_c+ic+hc-dc+extra_c),fam=0)
    return U,C
kf('f02',*at(22,3000,3000,house=False))
kf('f04',*at(35,20000,15000))
kf('h04',*at(30,12000,9000,house=False))
kf('i06',*at(31,8000,6000))
kf('j02',*at(33,6000,6000))
kf('l01',*at(45,25000,25000))
kf('m09',*at(65,0,0))
kf('n01',*at(52,40000,40000))
kf('o01',*at(65,0,0))
kf('p01',*at(80,0,0))
json.dump(K,open('dash.json','w'),indent=1)
for k,v in K.items(): print(k,v['U']['age'],v['U']['net'],v['C']['net'],v['U']['tax'],v['C']['tax'],v['U']['inv'],v['C']['inv'],v['U']['debt'],v['C']['debt'])
