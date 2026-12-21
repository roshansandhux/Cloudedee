# doc10 lifetime model – Alex (Michigan) vs Chris (Ontario). Today's rules & prices (Dec 2026), today's dollars, no inflation.
FX=1.44  # CAD per USD, Bank of Canada Dec 15-16 2026 (1.4412 / 1.4470)
def pay(P,r,n): return P*r/(1-(1+r)**-n)
# ---------- taxes ----------
def us_tax(w, married=False, kids=0):
    sd = 32200 if married else 16100
    br = [(24800,.10),(100800,.12),(211400,.22),(403550,.24)] if married else [(12400,.10),(50400,.12),(105700,.22),(201775,.24)]
    ti=max(0,w-sd); t=0; lo=0
    for hi,r in br:
        if ti>lo: t+=(min(ti,hi)-lo)*r
        lo=hi
    if ti>lo: t+=(ti-lo)*.32
    t=max(0,t-2200*kids)
    fica=.062*min(w,184500)+.0145*w
    mi=.0425*max(0,w-5900*(2+kids if married else 1))
    return t,fica,mi
def ca_tax(w):
    cpp=.0595*(min(w,74600)-3500)+.04*max(0,min(w,85000)-74600); ei=.0163*min(w,68900)
    enh=.01*(min(w,74600)-3500)+.04*max(0,min(w,85000)-74600)
    ti=w-enh
    f=0;lo=0
    for hi,r in [(58523,.14),(117045,.205),(181440,.26),(258482,.29),(1e9,.33)]:
        if ti>lo: f+=(min(ti,hi)-lo)*r
        lo=hi
    base=.0495*(min(w,74600)-3500)
    f-= .14*(16452+base+ei+1501)
    o=0;lo=0
    for hi,r in [(53891,.0505),(107785,.0915),(150000,.1116),(220000,.1216),(1e9,.1316)]:
        if ti>lo: o+=(min(ti,hi)-lo)*r
        lo=hi
    o-=.0505*(12989+base+ei)
    sur=.2*max(0,o-5818)+.36*max(0,o-7446)
    ohp=750 if w>72600 else 600 if w>48600 else 450 if w>38500 else 300 if w>36000 else 0
    return max(0,f),max(0,o)+sur+ohp,cpp,ei
if __name__=='__main__':
    print('== CCB (CA$) one child, AFNI 110k, 2026-27 params')
    red=.07*(82847-38237)+.032*(110000-82847); print(round(8157-red), round(6883-red), 'total to 18:', round(6*(8157-red)+12*(6883-red)))
    print('== CTC US 2200*17 =',2200*17)
    print('== daycare 4 yrs: MI 12000*4=',48000,' ON 19*250*4=',19*250*4)
    print('== teen summer job 400h')
    us=13.73*400; on=17.60*400
    print('US gross',us,'FICA',round(us*.0765,2),' ON gross',on,'CPP',round(.0595*(on-3500),2),'EI',round(on*.0163,2))
    print('== tuition MSU eng 4y', 2*8458+2*8653+4*9935)
    L=27000; m=pay(L,.0652/12,120); print('== US loan 27k 6.52% 10y: mo',round(m,2),'int',round(m*120-L))
    Lo=12000; m2=pay(Lo,.0595/12,120); print('== ON portion 12k at 5.95%: mo',round(m2,2),'int',round(m2*120-Lo),' fed 18k/120 =',18000/120,' total mo',round(m2+150,2))
    for w in (102000,):
        t,f,mi=us_tax(w); tot=t+f+mi; print('== US single',w,'fed',round(t),'fica',round(f),'MI',round(mi),'tot',round(tot),round(tot/w*100,1),'%')
    for w in (96554,):
        f,o,c,e=ca_tax(w); tot=f+o+c+e; print('== ON single',w,'fed',round(f),'ont',round(o),'cpp',round(c),'ei',round(e),'tot',round(tot),round(tot/w*100,1),'%', ' USD',round(w/FX))
    # cars
    print('== car US 51091*1.06=',round(51091*1.06),' ON 63016*1.13=',round(63016*1.13),'USD',round(63016*1.13/FX))
    for P,r,lab in ((51091*1.06-5000,.07,'US'),(63016*1.13-5000,.07,'ON')):
        m=pay(P,r/12,72); print(lab,'72mo 7% on',round(P),'mo',round(m),'int',round(m*72-P))
    # house
    m=pay(240000,.0715/12,360); print('== US 300k 20% down 7.15% 30y mo',round(m),'total int',round(m*360-240000))
    rc=(1+.0484/2)**(1/6)-1; m=pay(640000,rc,300); print('== ON 800k 20% down 4.84% 25y mo',round(m))
    # balance after 5y
    bal=640000
    for i in range(60): bal=bal*(1+rc)-m
    print('   balance after 5y',round(bal))
    for rr in (.0484,.0584,.0684):
        r2=(1+rr/2)**(1/6)-1; print('   renew at',rr,'mo',round(pay(bal,r2,240)))
    print('   US mo/income',round(pay(240000,.0715/12,360)*12/150000*100,1),'% ; ON',round(m*12/150000*100,1),'%')
    print('== CCB 2 kids under 6, AFNI 150k:',round(2*8157-(.135*(82847-38237)+.057*(150000-82847))))
    print('== EI parental: 55% of 68900/52=',round(.55*68900/52), ' extended 33%:',round(.33*68900/52))
    print('   standard 15 mat + 35 par weeks at 729 =',729*50)
    print('== daycare 2 kids: MI 2*12000=',24000,' ON 2*4750=',9500)
    # retirement
    aime=8333; pia=.9*1286+.32*(7749-1286)+.15*(aime-7749); print('== SS PIA',round(pia),'at 65 (-13.33%)',round(pia*(1-.1333)))
    cpp_full=.3333*74600/12+.08*(85000-74600)/12; print('== CPP fully enhanced, today $',round(cpp_full),' + OAS 742 =',round(cpp_full+742),'USD',round((cpp_full+742)/FX))
    # savings 13% of pay, 40 years, 5% nominal? use 4% real
    def fv(c,r,n): return c*((1+r)**n-1)/r
    for lab,sal in (('US',95000),('ON',90000)):
        print('== savings',lab,'13% of',sal,'40y 4% real',round(fv(.13*sal,.04,40)))
    print('== UI: MI 530*26=',530*26,' EI 729/wk USD',round(729/FX))
