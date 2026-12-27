"""Cuts the Short's lines out of the long video's voice track: vo.wav + vo.json. No new voices are made."""
import json,os,re,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));P=H+'/../dinos/';V=json.load(open(P+'vo.json'));L={l['id']:l for l in V['lines']};x,SR=sf.read(P+'vo.wav')
# new id, line, first word, last word (None = end), gap after, extra sound kept after the last word
PL=[('a1','a1',0,None,.1,0),('a2','a2',3,None,.12,0),('a3','a3',0,None,.2,0),('a4','a4',0,None,.12,0),('a5','a5',0,5,.02,0),('a5b','a5',10,None,.15,0),('b1','b1',0,None,.1,0),('b2','b2',4,None,.12,0),('b5','b5',0,None,.12,0),('b7','b7',0,None,.18,0),('b9','b9',0,None,.05,2.55),('b10','b10',0,None,.15,0),
('c8','c8',0,None,.1,0),('c10','c10',0,None,.12,0),('c11','c11',0,None,.15,0),('c12','c12',0,None,.25,0),('c13','c13',0,None,.15,0),('c14','c14',0,None,.15,0),('c15','c15',0,None,.3,0),('g2','g2',0,None,.1,0),('g3','g3',9,None,.12,0),('g4','g4',0,None,.1,0),('g5','g5',0,None,.25,0),('g8','g8',0,None,2.0,0)]
t=.05;out=[np.zeros(int(.05*SR))];lines=[]
for n,i,a,b,gap,ex in PL:
    l=L[i];W=l['words'][a:b];s=(W[0][1]-.03) if a else l['start']-.01;e=(min(W[-1][2]+.05,l['words'][b][1]-.02) if b else l['end']+.04)+ex
    y=x[int(s*SR):int(e*SR)].copy();f=int(.012*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);d=t-s
    w=[[q[0],round(q[1]+d,3),round(q[2]+d,3)] for q in W];lines.append({'id':n,'who':l['who'],'text':' '.join(q[0] for q in W),'start':round(max(t,w[0][1]-.02),3),'end':round(w[-1][2],3),'words':w});out+=[y,np.zeros(int(gap*SR))];t+=len(y)/SR+int(gap*SR)/SR
y=np.concatenate(out);sf.write(H+'/vo.wav',y,SR);json.dump({**{k:v for k,v in V.items() if k not in('lines','dur')},'dur':round(len(y)/SR,3),'lines':lines},open(H+'/vo.json','w'))
print(len(y)/SR);[print(q['id'],q['start'],q['end'],q['who'],q['text']) for q in lines]
