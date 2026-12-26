# Realistic person for our 3D Shorts.  Body, shapes, skeleton data: MakeHuman base assets (CC0 / public domain).
# Everything else (skinning, posing, clothes, hair, skin, eyes) is our own code.  Units: 1 = 10 cm, Z up, faces -Y, person's left = +X
import bpy,os,json,math,random
import numpy as np
from mathutils import Vector as V,Matrix,Quaternion
MH=os.environ.get('MH','/home/user/makehumancommunity/makehuman/makehuman/data')
def cv(a): a=np.asarray(a,float); return np.stack([a[...,0],-a[...,2],a[...,1]],-1)
def load():
    v=[];uv=[];f={};g=''
    for l in open(MH+'/3dobjs/base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': v.append([float(x) for x in p[1:4]])
        elif p[0]=='vt': uv.append([float(x) for x in p[1:3]])
        elif p[0]=='g': g=p[1]
        elif p[0]=='f': f.setdefault(g,[]).append([int(x.split('/')[0])-1 for x in p[1:]])
    return cv(v),f
_T={}
def target(n):
    if n not in _T:
        i=[];d=[]
        for l in open(f'{MH}/targets/{n}.target'):
            if l[0]=='#' or not l.strip(): continue
            p=l.split(); i.append(int(p[0])); d.append([float(x) for x in p[1:4]])
        _T[n]=(np.array(i,int),cv(d) if d else np.zeros((0,3)))
    return _T[n]
EX='expression/units/caucasian/'
FACE={'blinkL':EX+'eye-left-closure','blinkR':EX+'eye-right-closure','wideL':EX+'eye-left-opened-up','wideR':EX+'eye-right-opened-up','browUpL':EX+'eyebrows-left-up','browUpR':EX+'eyebrows-right-up','browInL':EX+'eyebrows-left-inner-up','browInR':EX+'eyebrows-right-inner-up','browDnL':EX+'eyebrows-left-down','browDnR':EX+'eyebrows-right-down','smile':EX+'mouth-corner-puller','open':EX+'mouth-open','frown':EX+'mouth-depression','purse':EX+'mouth-pursing','slitL':EX+'eye-left-slit','slitR':EX+'eye-right-slit'}
PRE={'neutral':{},'worry':dict(browInL=.9,browInR=.9,browUpL=.25,browUpR=.25,frown=.5,wideL=.2,wideR=.2),'shock':dict(browUpL=1,browUpR=1,wideL=.9,wideR=.9,open=.55),'think':dict(browDnL=.7,browUpR=.7,purse=.35,slitL=.3),'smile':dict(smile=.8,slitL=.2,slitR=.2,browUpL=.2,browUpR=.2),'focus':dict(browDnL=.6,browDnR=.6,slitL=.25,slitR=.25)}
def nz(a): return V(a).normalized()
def frame(d,n):
    """rotation matrix whose Y axis = d and Z axis ~ n"""
    y=nz(d); x=y.cross(V(n)).normalized(); z=x.cross(y); return Matrix((x,y,z)).transposed()
class Human:
    def __init__(s,mats,col,shape=(),shirt=True,hair=True,seed=2,hands_only=False,nohead=False,only=None):
        s.nohead=nohead; s.only=only
        s.col=col; s.m=mats; v,s.F=load(); s.ex={}
        for n,w in [('macrodetails/caucasian-male-young',1),('macrodetails/universal-male-young-averagemuscle-averageweight',.75),('macrodetails/universal-male-young-averagemuscle-minweight',.25),('macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions',.4)]+list(shape):
            i,d=target(n); v[i]+=d*w
        rg=json.load(open(MH+'/rigs/default.mhskel')); J={k:V(v[i].mean(0)) for k,i in rg['joints'].items()}; s.B=rg['bones']
        s.head_={b:J[q['head']] for b,q in s.B.items()}; s.tail_={b:J[q['tail']] for b,q in s.B.items()}; s.names=list(s.B)
        od=[]; 
        def add(b):
            if b in od: return
            if s.B[b]['parent']: add(s.B[b]['parent'])
            od.append(b)
        [add(b) for b in s.names]; s.names=od; s.ix={b:i for i,b in enumerate(od)}; s.par=[s.ix[s.B[b]['parent']] if s.B[b]['parent'] else -1 for b in od]
        W=np.zeros((len(v),len(od)))
        for b,l in json.load(open(MH+'/rigs/default_weights.mhw'))['weights'].items():
            for i,w in l: W[i,s.ix[b]]=w
        t=W.sum(1); W[t==0,s.ix['root']]=1; W/=W.sum(1)[:,None]; s.W=W; s.v=v
        s.loc={}; s.wld={}; s.P=[Matrix.Identity(4) for _ in od]; s.parts=[]; s.root=Matrix.Identity(4)
        s.build(shirt,hair,seed,hands_only)
    # ---- posing: rotations are deltas in body space applied at the joint
    def reset(s): s.loc={}; s.wld={}
    def rot(s,b,ax,a): s.loc[b]=Quaternion(V(ax),a).to_matrix()@s.loc.get(b,Matrix.Identity(3))
    def solve(s,upto=None):
        for i,b in enumerate(s.names):
            p=s.P[s.par[i]] if s.par[i]>=0 else s.root; h=s.head_[b]; H=p@h
            if b in s.wld: R=s.root.to_3x3()@s.wld[b]
            else: R=p.to_3x3()@s.loc.get(b,Matrix.Identity(3))
            s.P[i]=Matrix.Translation(H)@R.to_4x4()@Matrix.Translation(-h)
            if b==upto: break
    def pos(s,b): return s.P[s.ix[b]]@s.head_[b]
    def hinv(s,q): return s.root.inverted()@V(q)
    def handrest(s,q):
        w=s.head_['wrist.'+q]; d=nz(s.head_['finger3-1.'+q]-w); a=s.head_['finger2-1.'+q]-s.head_['finger5-1.'+q]; n=nz(d.cross(a)); 
        return d,(n if q=='L' else -n)     # n = out of the palm
    def arm(s,q,wrist,elbow,fdir,palm,world=True):
        """put the wrist at a point; elbow = direction the elbow points to; fdir = where fingers point; palm = where the palm faces"""
        s.solve(); ri=s.root.to_3x3().inverted()
        if world: wrist=s.hinv(wrist); elbow=ri@V(elbow); fdir=ri@V(fdir); palm=ri@V(palm)
        S=s.hinv(s.pos('upperarm01.'+q)); a,b,c=[s.head_[k+q] for k in ('upperarm01.','lowerarm01.','wrist.')]; L1=(b-a).length; L2=(c-b).length
        d=V(wrist)-S; D=min(d.length,(L1+L2)*.999); d.normalize(); x=(L1*L1-L2*L2+D*D)/(2*D); h=math.sqrt(max(0,L1*L1-x*x)); e=V(elbow); e=(e-d*e.dot(d)).normalized(); E=S+d*x+e*h; T=S+d*D
        # hinge axes
        r_h=nz((b-a).cross(c-b)); p_h=nz((E-S).cross(T-E)) if h>.01 else nz(d.cross(e))
        U=frame(E-S,p_h)@frame(b-a,r_h).inverted(); L=frame(T-E,p_h)@frame(c-b,r_h).inverted()
        rd,rn=s.handrest(q); H=frame(fdir,palm)@frame(rd,rn).inverted()
        # forearm twist follows the hand
        ax=nz(T-E); k=(H@L.inverted()).to_quaternion(); tw=2*math.atan2(V((k.x,k.y,k.z)).dot(ax),k.w); tw=(tw+math.pi)%(2*math.pi)-math.pi
        for n,m in (('upperarm01.',U),('upperarm02.',U),('lowerarm01.',Matrix.Rotation(tw*.35,3,ax)@L),('lowerarm02.',Matrix.Rotation(tw*.75,3,ax)@L),('wrist.',H)): s.wld[n+q]=m
        s.solve()
    def fingers(s,q,curl,spread=0,thumb=(0,0,0)):
        """curl: 4 values (index..little), each number or 3 joint angles; thumb: (across, bend1, bend2)"""
        d,n=s.handrest(q); 
        for i,c in enumerate(curl):
            c=c if hasattr(c,'__len__') else (c,c*1.05,c*.7); f=i+2
            for j in range(3):
                b=f'finger{f}-{j+1}.{q}'; dd=nz(s.tail_[b]-s.head_[b]); ax=nz(dd.cross(n)); s.loc[b]=Matrix.Rotation(c[j],3,ax)@(Matrix.Rotation(spread*(1.5-i)*(1 if q=='L' else -1),3,n) if j==0 else Matrix.Identity(3))
        b=[f'finger1-{j}.{q}' for j in (1,2,3)]; dd=nz(s.tail_[b[1]]-s.head_[b[0]]); side=nz(s.head_['finger5-1.'+q]-s.head_['finger2-1.'+q]); ax2=nz(dd.cross(side)); ax=nz(dd.cross(n))
        s.loc[b[0]]=Matrix.Rotation(thumb[0],3,ax)@Matrix.Rotation(thumb[1]*.5,3,ax2); s.loc[b[1]]=Matrix.Rotation(thumb[1],3,ax2); s.loc[b[2]]=Matrix.Rotation(thumb[2],3,ax2)
    def look(s,yaw=0,pitch=0,roll=0,body=0,lean=0):
        """head turn (yaw + = to the person's left), pitch + = down"""
        for b,k in (('neck01',.2),('neck02',.2),('neck03',.15),('head',.45)): s.loc[b]=Matrix.Rotation(yaw*k,3,'Z')@Matrix.Rotation(pitch*k,3,'X')@Matrix.Rotation(roll*k,3,'Y')
        for b in ('spine04','spine03','spine02','spine01'): s.loc[b]=Matrix.Rotation(body/4,3,'Z')@Matrix.Rotation(lean/4,3,'X')
    def face(s,mood='neutral',k=1,**kw):
        e={a:b*k for a,b in PRE[mood].items()} if isinstance(mood,str) else dict(mood); e.update(kw); s.ex=e
    def eyes(s,yaw=0,pitch=0): s.gaze=(yaw,pitch)
    gaze=(0,0)
    def apply(s):
        s.solve(); v=s.v.copy()
        for k,w in s.ex.items():
            if abs(w)>1e-3: i,d=target(FACE[k]); v[i]+=d*w
        M=np.array([np.array(m) for m in s.P]); A=np.einsum('vb,bij->vij',s.W,M,optimize=True); o=np.einsum('vij,vj->vi',A[:,:3,:3],v)+A[:,:3,3]; s.cur=o
        for ob,idx,off in s.parts:
            c=o[idx]
            if off is not None: c=c+np.einsum('vij,vj->vi',A[idx][:,:3,:3],off)
            ob.data.vertices.foreach_set('co',c.astype(np.float32).ravel()); ob.data.update()
        H=s.P[s.ix['head']]
        for ob in s.onhead: ob.matrix_world=H
        for ob,q,c in s.eyeb: ob.matrix_world=H@Matrix.Translation(c)@(Matrix.Rotation(s.gaze[0],4,'Z')@Matrix.Rotation(s.gaze[1],4,'X'))
        # brows follow the skin
        for ob,q in s.brow:
            up=s.ex.get('browUp'+q,0)*.1+s.ex.get('browIn'+q,0)*.05-s.ex.get('browDn'+q,0)*.07; tl=s.ex.get('browIn'+q,0)*.18-s.ex.get('browDn'+q,0)*.14; c=s.bc[q]
            ob.matrix_world=H@Matrix.Translation(V((0,-.02,up)))@Matrix.Translation(c)@Matrix.Rotation(tl*(1 if q=='L' else -1),4,'Y')@Matrix.Translation(-c)
    def tip(s,q,f,k=.85):
        b=f'finger{f}-3.{q}'; return s.P[s.ix[b]]@s.head_[b].lerp(s.tail_[b],k)
    def hand(s,q):
        """world frame of the hand: point between thumb and index tips, finger direction, palm normal"""
        d,n=s.handrest(q); R=s.P[s.ix['wrist.'+q]].to_3x3(); return (s.tip(q,1)+s.tip(q,2))/2,(R@d).normalized(),(R@n).normalized()
    # ---- building
    def mesh(s,name,faces,mat,off=None,sub=1):
        idx=sorted({i for f in faces for i in f}); mp={i:k for k,i in enumerate(idx)}; me=bpy.data.meshes.new(name); me.from_pydata([tuple(s.v[i]) for i in idx],[],[[mp[i] for i in f] for f in faces]); me.materials.append(mat)
        for p in me.polygons: p.use_smooth=True
        if name=='shirt':
            u=me.uv_layers.new()
            for l in me.loops: c=me.vertices[l.vertex_index].co; u.data[l.index].uv=((c.x+1.05)/2.1,(c.z-3.15)/1.3) if c.y<.2 else (-3,-3)
        ob=bpy.data.objects.new(name,me); s.col.objects.link(ob); idx=np.array(idx)
        if sub: m=ob.modifiers.new('s','SUBSURF'); m.levels=m.render_levels=sub
        s.parts.append((ob,idx,off(idx,ob) if off else None)); return ob,idx
    def nrm(s,ob): n=np.zeros(len(ob.data.vertices)*3,np.float32); ob.data.vertices.foreach_get('normal',n); return n.reshape(-1,3).astype(float)
    def build(s,shirt,hair,seed,hands_only):
        v=s.v; dom=np.array(s.names)[s.W.argmax(1)]; armb={b for b in s.names if b[:8] in('upperarm','lowerarm') or b[:5]=='wrist' or b[:6] in('finger','metaca')}; ua=np.isin(dom,[b for b in s.names if b.startswith('upperarm')])
        t_=np.zeros(len(v))
        for q in 'LR':
            a,b=np.array(s.head_['upperarm01.'+q]),np.array(s.head_['lowerarm01.'+q]); k=(v[:,0]>0)==(q=='L'); t_[k]=((v-a)@(b-a)/((b-a)@(b-a)))[k]
        isarm=np.isin(dom,list(armb)); s.isarm=isarm; hip=s.head_['upperleg01.L'].z; neck=s.head_['neck01'].z
        leg=np.isin(dom,[b for b in s.names if b[:8] in('upperleg','lowerleg') or b[:4]=='foot' or b[:3]=='toe'])
        inshirt=np.where(isarm,t_<.62,(v[:,2]>hip-.2)&~leg&(v[:,2]<neck+.02-.16*np.clip(-(v[:,1]),0,1)))
        inje=~isarm&(v[:,2]<hip+.75)
        body=s.F['body']
        def hidden(f): 
            c=v[f]; return all((isarm[i] and t_[i]<.5) or (not isarm[i] and v[i,2]<neck-.55) for i in f)
        bf=[f for f in body if not (shirt and hidden(f))]
        if s.nohead: bf=[f for f in bf if all(isarm[i] for i in f)]
        if s.only: bf=[f for f in bf if all((v[i,0]>0)==(s.only=='L') for i in f)]
        if hands_only: bf=[f for f in bf if all(isarm[i] for i in f)]
        s.body,bi=s.mesh('body',bf,s.m['skin'],sub=2 if hands_only else 1); s.paint(bi)
        s.onhead=[]; s.eyeb=[]; s.brow=[]; s.bc={}
        if shirt:
            R=random.Random(seed)
            ti=s.F['helper-tights']; sf=[f for f in ti if all(inshirt[i] for i in f)]
            if s.nohead: sf=[f for f in sf if all(isarm[i] for i in f) and not (s.only and any((v[i,0]>0)!=(s.only=='L') for i in f))]
            from collections import Counter
            ec=Counter(tuple(sorted((f[k],f[(k+1)%len(f)]))) for f in sf for k in range(len(f))); bd={i for e,n in ec.items() if n==1 for i in e}
            nc=V(s.head_['neck01'])
            def off(idx,ob):
                n=s.nrm(ob); p=v[idx].copy(); T=t_[idx]; A=isarm[idx]; k=np.where(A,.13+.13*np.clip(T,0,1),.09+.17*np.clip((neck-.8-p[:,2])/3,0,1)); w=.03*np.sin(p[:,2]*3.1+p[:,0]*2.3)+.025*np.sin(p[:,0]*4.1-p[:,2]*2.2+p[:,1]*3)
                o=n*(k+w)[:,None]
                for j,i in enumerate(idx):           # clean hems
                    if i not in bd: continue
                    if A[j] and T[j]>.3:
                        q='L' if p[j,0]>0 else 'R'; ax=np.array(s.head_['lowerarm01.'+q]-s.head_['upperarm01.'+q]); o[j]+=ax*(.62-T[j])
                    elif p[j,2]<hip+1.2: o[j,2]=hip-.12-p[j,2]
                    else:
                        r=p[j,:2]-np.array([0,nc.y]); r=r/np.linalg.norm(r); tz=neck+.10+.32*r[1]; rad=np.array([.74,.66+.05*(r[1]<0)]); tq=np.array([0,nc.y+.02])+r*rad; o[j]=np.array([tq[0]-p[j,0],tq[1]-p[j,1],tz-p[j,2]])
                return o
            s.shirt,_=s.mesh('shirt',sf,s.m['shirt'],off,sub=2); m=s.shirt.modifiers.new('t','SOLIDIFY'); m.thickness=.05; m.offset=1
            if not hands_only:
                s.jeans,_=s.mesh('jeans',[f for f in ti if all(inje[i] for i in f)],s.m['jeans'],lambda idx,ob:s.nrm(ob)*.09,sub=2)
        if hands_only or s.nohead: s.apply(); return
        # eyes
        for q,h in (('L','helper-l-eye'),('R','helper-r-eye')):
            i=sorted({k for f in s.F[h] for k in f}); c=v[i]; mn,mx=c.min(0),c.max(0); ce=V((mn+mx)/2); r=float((mx-mn)[0]/2)
            s.er=r; me=bpy.data.meshes.new('eye'); import bmesh; b=bmesh.new(); bmesh.ops.create_uvsphere(b,u_segments=48,v_segments=32,radius=r*.985); bmesh.ops.rotate(b,verts=b.verts,cent=(0,0,0),matrix=Matrix.Rotation(math.pi/2,3,'X')); b.to_mesh(me); b.free()
            for p in me.polygons: p.use_smooth=True
            me.materials.append(s.m['eye']); o=bpy.data.objects.new('eye',me); s.col.objects.link(o); s.eyeb.append((o,q,ce))
        s.mesh('teeth',s.F['helper-upper-teeth']+s.F['helper-lower-teeth'],s.m['teeth']); s.mesh('tongue',s.F['helper-tongue'],s.m['tongue'])
        if hair: s.hair(seed)
        s.apply()
    def paint(s,idx):
        """colour map per vertex: r = redness, g = lips, b = stubble / scalp"""
        p=s.v[idx]; e=[V(np.mean([s.v[k] for f in s.F[h] for k in f],0)) for h in ('helper-l-eye','helper-r-eye')]; ez_=e[0].z; ex_=abs(e[0].x); ey=e[0].y
        s.lip={}
        for n_ in ('upperlip','lowerlip'):
            i_,d_=target(f'mouth/mouth-{n_}-volume-incr'); l_=np.linalg.norm(d_,axis=1); s.lip.update({int(a_):float(min(1,b_/l_.max()*1.8)) for a_,b_ in zip(i_,l_)})
        lipb=[s.ix[b] for b in s.names if b.startswith('oris')]; mz=np.mean([s.head_[b].z for b in ('oris05','oris01')]); s.mz=mz; a=s.body.data.attributes.new('paint','FLOAT_COLOR','POINT'); c=np.zeros((len(idx),4),np.float32); c[:,3]=1
        g=lambda x,y,z,r:np.exp(-(((p[:,0]-x)/r)**2+((p[:,1]-y)/(r*1.6))**2+((p[:,2]-z)/r)**2))
        c[:,0]=.8*g(ex_*1.25,ey-.1,ez_-.55,.35)+.8*g(-ex_*1.25,ey-.1,ez_-.55,.35)+.9*g(0,ey-.6,ez_-.42,.2)
        ear=(np.abs(p[:,0])>.68)&(np.abs(p[:,2]-(ez_-.2))<.5); c[ear,0]+=.55
        for q in 'LR':
            for f in range(1,6):
                for j in (2,3): h=np.array(s.head_[f'finger{f}-{j}.{q}']); c[:,0]+=.55*np.exp(-((p-h)**2).sum(1)/.018)
                h=np.array(s.tail_[f'finger{f}-3.{q}']); c[:,0]+=.8*np.exp(-((p-h)**2).sum(1)/.03)
        s.eye=(ex_,ey,ez_); s.mouth=mz
        c[:,2]=np.clip((ez_-.55-p[:,2])/.25,0,1)*np.clip((p[:,2]-(mz-1.0))/.3,0,1)*np.clip((.35-p[:,1]*1.0+0)/.3,0,1)*(np.abs(p[:,0])<.85)
        lw=s.W[idx][:,lipb].sum(1); lm=np.array([s.head_[b] for b in s.names if b.startswith('oris')]); lc=lm.mean(0); s.lc=lc
        pn=s.v[:13380]; tt,_=target('mouth/mouth-upperlip-volume-incr'); t2,_=target('mouth/mouth-lowerlip-volume-incr'); lips=set(map(int,tt))|set(map(int,t2)); 
        for k,i in enumerate(idx):
            if int(i) in lips: c[k,0]+=1.0*s.lip.get(int(i),0); c[k,2]*=1-s.lip.get(int(i),0)
        a.data.foreach_set('color',c.ravel()); s.skinidx=idx
    def curves(s,name,strands,mat,rad,parent='head'):
        c=bpy.data.hair_curves.new(name); c.add_curves([len(q) for q in strands]); P=np.array([x for q in strands for x in q],np.float32); c.points.foreach_set('position',P.ravel()) if False else c.attributes['position'].data.foreach_set('vector',P.ravel())
        r=np.concatenate([np.linspace(1,.35,len(q))*rad for q in strands]).astype(np.float32); at=c.attributes.get('radius') or c.attributes.new('radius','FLOAT','POINT'); at.data.foreach_set('value',r)
        o=bpy.data.objects.new(name,c); s.col.objects.link(o); c.materials.append(mat); return o
    def surf(s,test,n,R):
        """random points on body faces that pass test -> (point, normal)"""
        fs=[f for f in s.F['body'] if test(s.v[f].mean(0))]; T=[(f[0],f[1],f[2]) for f in fs]+[(f[0],f[2],f[3]) for f in fs if len(f)>3]; A=np.array([[s.v[i] for i in t] for t in T]); cr=np.cross(A[:,1]-A[:,0],A[:,2]-A[:,0]); ar=np.linalg.norm(cr,axis=1); k=R.choice(len(T),n,p=ar/ar.sum()); a,b=R.random(n),R.random(n); m=a+b>1; a[m]=1-a[m]; b[m]=1-b[m]
        return A[k,0]+(A[k,1]-A[k,0])*a[:,None]+(A[k,2]-A[k,0])*b[:,None],cr[k]/ar[k][:,None]
    def hair(s,seed):
        R=np.random.default_rng(seed); ex_,ey,ez_=s.eye; c=np.array(s.head_['head']); top=s.v[s.F['body'][0]].mean(0); hv=s.v[:13380][s.v[:13380][:,2]>ez_]; zt=hv[:,2].max(); yb=hv[:,1].max(); yf=hv[:,1].min(); s.hb=(zt,yb,yf)
        cy=(yb+yf)/2
        def line(p):   # hairline height for a direction on the head
            u=(p[1]-yf)/(yb-yf)          # 0 forehead .. 1 back
            side=abs(p[0]); 
            if u<.42: return ez_+.70-.06*np.clip((side-.35)/.3,0,1)-.95*np.clip((u-.24)/.16,0,1)*(side>.4)
            return ez_-.02-.62*np.clip((u-.5)/.3,0,1)
        def test(p): return p[2]>line(p) and p[2]>ez_-.75 and not(abs(p[0])>.80 and p[2]<ez_+.05 and p[1]<cy+.35)
        P,N=s.surf(test,30000,R); st=[]
        for p,n in zip(P,N):
            if not test(p): continue
            u=(p[1]-yf)/(yb-yf); up=np.clip((p[2]-ez_-.35)/.75,0,1); L=.17+.62*up*(1-.35*u)+R.normal(0,.05); L=max(.12,L)
            # comb: swept back and to one side, volume on top
            d=n*(.16+.80*up)+np.array([.42*up+.1*np.sign(p[0])*(1-up),.75*up+.30,-.75*(1-up)+.35*up*(1-u)])+R.normal(0,.07,3); d/=np.linalg.norm(d); q=[p-n*.02]; k=6
            for j in range(k):
                d=d+np.array([.05*up,.13*up+.02,-.17*up-.03*(1-up)])*1.0; r=(q[-1]-[0,cy,ez_+.25]); rn=np.linalg.norm(r); 
                if (d@r)<0: d=d-r*(d@r)/(rn*rn)*.9
                d/=np.linalg.norm(d); q.append(q[-1]+d*L/k)
            st.append(q)
        s.onhead.append(s.curves('hair',st,s.m['hair'],.0078))
        # scalp shade is painted on the skin
        a=s.body.data.attributes['paint']; n=len(s.skinidx); c=np.zeros(n*4,np.float32); a.data.foreach_get('color',c); c=c.reshape(-1,4)
        for k,i in enumerate(s.skinidx):
            if s.v[i][2]>ez_-.8 and test(s.v[i]): c[k,1]=1
        a.data.foreach_set('color',c.ravel())
        # eyebrows
        for q,sg in (('L',1),('R',-1)):
            bx=lambda p:(sg*p[0]-ex_*1.08)/.235; arc=lambda x:ez_+.195+.05*(1-x*x)-.02*x
            t=lambda p:abs(bx(p))<1.1 and abs(p[2]-arc(bx(p)))<.12 and p[1]<cy-.3
            P,N=s.surf(t,5000,R); st=[]
            for p,n in zip(P,N):
                x=bx(p); w=.030*(1-.6*max(0,x)**2)
                if abs(x)>1.05 or abs(p[2]-arc(x))>w: continue
                d=np.array([sg*(.9),-.0,.55-.75*(x+1)*.5])+n*.12+R.normal(0,.10,3); d/=np.linalg.norm(d); l=.06+R.random()*.035; st.append([p,p+d*l*.5,p+d*l*.95+np.array([sg*.01,.01,-.01])])
            s.bc[q]=V((sg*ex_,ey-.3,ez_+.24)); s.brow.append((s.curves('brow'+q,st[:300],s.m['brow'],.0042),q))
