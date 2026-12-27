"""Sixteen voice parts -> one vo.wav with room for the pictures after some lines, plus timings.json and env.json (mouths)."""
import json,re,numpy as np,soundfile as sf
N=json.load(open('phrases.json')); SR=48000; script={l[:3]:l[4:].strip() for l in open('script.txt') if l.strip()}
A="""a01 .8 a02 .2 a04 1.1 a05 .5 a07 1.0 a10 .6 a11 1.6 b01 .7 b02 .4 b04 .9 b06 .8 b08 .5 b09 1.0 b11 .9 b12 .7 b13 1.1 b14 1.6
c03 .8 c04 .5 c05 .9 c06 .8 c10 1.0 c12 .7 c14 1.6 d01 .6 d03 .5 d04 .5 d05 1.0 d08 .4 d10 1.8 e02 .5 e03 1.4 e05 .8 e07 .4 e08 .5 e09 .6 e10 .3 e11 1.2 e13 .7 e15 .8 e17 1.4
f02 .5 f03 .7 f04 .8 f05 .3 f06 .8 f07 .4 f10 .9 f11 .4 f12 .8 f13 1.0 f14 .6 f15 1.6 g03 .7 g05 .9 g07 .7 g08 .3 g09 1.0 g10 .8 g12 .8 g13 1.6
h01 .5 h03 .8 h05 1.1 h06 .8 h07 .8 h09 .7 h10 .6 h11 .4 h12 .9 h15 .9 h16 .4 h17 1.5 h19 .5 h20 .6 h21 1.3 i01 .5 i03 .4 i06 .8 i07 .7 i08 .8 i09 .7 i10 .5 i11 1.0 i12 2.0
j01 1.0 j03 .4 j05 .5 j07 .6 j09 .6 j12 .9 j14 .4 j15 .9 j16 .7 j17 .9 j18 .8 k02 .5 k05 .5 k06 .3 k07 .8 k10 .7 k12 .5 k14 .6 k19 .6 k20 .8 k22 .5 k23 .5 k26 1.0 k27 .5 k29 1.0
l02 .5 l04 .3 l06 .7 l07 .3 l08 .7 l10 .6 l12 .7 l14 1.3 m02 .3 m03 .8 m04 .7 m05 .7 m07 .8 m10 .8 m11 .8 m12 .6 m13 .6 m14 .8 m17 .8 m19 .6 m20 .7 m22 .5 m23 .5 m24 .8 m25 1.4 m26 .5 m28 .6 m29 .6 m30 1.8
n02 .5 n03 .4 n04 .4 n05 .8 n06 1.0 n07 .4 n08 1.8 n09 .4 n10 .4 n11 .8 n12 .6 n13 .6 n14 1.2 o02 .5 o03 .8 o06 .5 o07 .8 o09 .5 o10 .9 o11 .7 o12 .6 o13 .9 o15 .8 o17 .8 o19 .6 o20 1.0 o21 .6 o22 .4 o23 1.2 o24 .9 o25 1.4 o26 2.0
p01 .5 p02 .4 p03 .6 p04 .6 p05 1.0 p06 .8 p08 .6 p09 1.4 p11 .5 p12 .5 p13 1.2 p14 .4 p15 .7 p16 3.5""".split()
ADD={A[i]:float(A[i+1]) for i in range(0,len(A),2)}; seg=[np.zeros(int(.4*SR),'float32')]; pos=len(seg[0]); out=[]; fr=int(.01*SR)
for part,cnt in N.items():
    y,_=sf.read(f'voice/{part}/vo.wav',dtype='float32'); P=[q for q in json.load(open(f'voice/{part}/timings.json'))['phrases'] if not re.fullmatch(r'\[.*\]|',q['heard'].strip())]; assert sum(cnt)==len(P); i=0; prev=0
    for n,k in enumerate(cnt):
        L=P[i:i+k]; i+=k; id=f'{part}{n+1:02d}'; b=L[-1]['end']; nx=P[i]['start'] if i<len(P) else len(y)/SR
        lo,hi=int((b+.03)*SR),int((nx-.03)*SR); w=int(.02*SR); cut=min(range(lo,max(lo+1,hi-w),w//2),key=lambda q:float((y[q:q+w]**2).sum())) if hi-lo>2*w else (lo+hi)//2
        q=y[prev:cut].copy(); q[:fr]*=np.linspace(0,1,fr); q[-fr:]*=np.linspace(1,0,fr); off=(pos-prev)/SR
        out.append(dict(id=id,start=round(L[0]['start']+off,3),end=round(b+off,3),text=script[id],w=[round(z['start']+off,3) for z in L],we=[round(z['end']+off,3) for z in L]))
        z=np.zeros(int(ADD.get(id,.12)*SR),'float32'); seg+=[q,z]; pos+=len(q)+len(z); prev=cut
v=np.concatenate(seg); D=np.ceil(len(v)/SR*30)/30; v=np.concatenate([v,np.zeros(int(round(D*SR))-len(v),'float32')]); sf.write('vo.wav',v,SR)
json.dump(dict(duration=round(float(D),4),lines=out),open('timings.json','w'),indent=0,ensure_ascii=False); n=SR/30; e=np.array([np.sqrt((v[int(i*n):int((i+1)*n)]**2).mean()) if int(i*n)<len(v) else 0 for i in range(int(D*30)+2)]); p8=np.percentile(e[e>.004],80)
json.dump([round(float(min(1,(q/p8)**.8)),3) for q in e],open('env.json','w')); print(D,len(out))
