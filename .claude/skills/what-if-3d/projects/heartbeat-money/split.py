"""voice/packs/SESSION.mp3 + packs.json -> voice/ID.mp3 (one clip per line). Cuts in the quiet gap after the last word of each paragraph."""
import json,re,subprocess as sp,numpy as np
SR=48000; norm=lambda s:re.sub(r'\s+',' ',s).strip()
L=[l.rstrip('\n').split(' | ',2) for f in ('script.md','../heartbeat-short/script.md') for l in open(f) if ' | ' in l and l[0]!='#']; by={}; [by.setdefault((w,norm(t)),[]).append(i) for i,w,t in L]; done={}; clip={}
for p in json.load(open('packs.json')):
    f=f"voice/packs/{p['session']}.mp3"; y=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4')
    h=480; e=np.array([np.sqrt((y[a:a+h]**2).mean()) for a in range(0,len(y)-h+1,h)]); thr=max(.003,np.percentile(e,95)*.05)
    W=p['words']; k=0; cuts=[0]; ids=[]; ws=[]; Q=re.split(r'\n\n',p['prompt'])
    for qi,q in enumerate(Q):
        ids.append(by[p['who'],norm(q)].pop(0)); n=len(q.split()); w=W[k:k+n]; assert norm(q).split()==[x['text'] for x in w],(q,[x['text'] for x in w]); k+=n; ws.append(w)
        if qi<len(Q)-1:
            i=k
            while W[i]['text'].startswith('[') or ('[' in ' '.join(x['text'] for x in W[k:i+1]) and ']' not in ' '.join(x['text'] for x in W[k:i])): i+=1
            a=int((w[-1]['end']-.18)*100); b=max(a+6,int((W[i]['start']+.06)*100)); g=np.where(e[a:b]<thr)[0]
            if len(g):
                r=[g[0]]
                for x in g[1:]:
                    if x==r[-1]+1: r.append(x)
                    elif len(r)<6: r=[x]
                    else: break
                c=a+r[len(r)//2]; ok=len(r)>=6
            else: c=a+int(np.argmin(e[a:b])); ok=False
            if not ok: print('tight cut after',ids[-1],'gap',len(g)*10,'ms, level',round(float(e[c]/thr),2))
            cuts.append(c*h)
    cuts.append(len(y))
    for i,a,b,w in zip(ids,cuts,cuts[1:],ws):
        r=[]; tag=0
        for x in w:
            if x['text'][0]=='[': tag=1
            if not tag: r.append([x['text'],round(max(0,x['start']-a/SR),3),round(x['end']-a/SR,3)])
            if x['text'][-1]==']': tag=0
        clip[i]=r
        c=y[a:b].copy(); n=240; c[:n]*=np.linspace(0,1,n); c[-n:]*=np.linspace(1,0,n)
        sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'voice/{i}.mp3'],input=c.tobytes(),check=True); done[i]=len(c)/SR
print(len(done),'of',len(L),'lines',round(sum(done.values()),1),'s; missing',[i for i,_,_ in L if i not in done])
json.dump(clip,open('clips.json','w'),ensure_ascii=False)
