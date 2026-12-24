"""doc12 maths: Sun removed for 7 days, then put back at the same place (Sun's frame). SI units."""
import numpy as np
GM=1.32712440018e20; AU=1.495978707e11; D=86400.; c=299792458.
print('light time 1 AU: %.1f s = %d:%04.1f'%(AU/c,AU/c//60,AU/c%60))
def orbit(r,v):
    E=v@v/2-GM/np.hypot(*r); h=r[0]*v[1]-r[1]*v[0]; a=-GM/2/E; e=np.sqrt(max(0,1+2*E*h*h/GM**2)); return a,e
def run(e0,nu):
    a=AU; p=a*(1-e0**2); r=p/(1+e0*np.cos(nu)); R=r*np.array([np.cos(nu),np.sin(nu)]); V=np.sqrt(GM/p)*np.array([-np.sin(nu),e0+np.cos(nu)])
    R2=R+V*7*D; a2,e2=orbit(R2,V); T=2*np.pi*np.sqrt(a2**3/GM)/D
    return np.hypot(*V)*7*D/1e9,(np.hypot(*R2)-r)/1e9,a2/AU,e2,T,a2*(1-e2)/1e9,a2*(1+e2)/1e9
print('columns: drift Mkm, extra distance Mkm, a AU, e, year days, perihelion Mkm, aphelion Mkm')
print('circular',np.round(run(0,0),3))
for m,nu in (('Jan 3',0),('Apr 4',np.radians(91)),('Jun 10',np.radians(157)),('Jul 4',np.pi),('Oct',np.radians(269))): print(m,np.round(run(.0167,nu),3))
_,_,a,e,T,q,Q=run(.0167,np.radians(157)); print('sunlight at closest/farthest vs 1 AU: %+.0f%% %+.0f%%'%(((AU/1e9/q)**2-1)*100,((AU/1e9/Q)**2-1)*100))
AUl=AU/c/60
for n,x in (('Venus nearest',.723),): print(n,'goes dark after',round((x+1-x)*AUl,1),'min (always >= 8.3)')
for n,x in (('Mars',1.52),('Jupiter',5.2),('Saturn',9.54),('Uranus',19.2),('Neptune',30.07)): print(n,'at opposition: last light reaches Earth after',round((x+x-1)*AUl),'min')
print('full Moon goes dark',round(2*384400e3/c,2),'s after the sky'); print('solar wind 400 km/s: %.1f days; 700: %.1f'%(AU/4e5/D,AU/7e5/D))
Msun=1.989e30;Mm=7.342e22;print('solar/lunar tide ratio %.2f'%((Msun/AU**3)/(Mm/3.844e8**3)))
S=1361.;print('sunlight intercepted by Earth: %.0f trillion MW (PW %.0f)'%(S*np.pi*6.371e6**2/1e18,S*np.pi*6.371e6**2/1e15), ' x world electricity', round(S*np.pi*6.371e6**2/(31800e12*3600/(365*D))))
# --- cooling: 40-layer grey-ish land column (night only) with surface slab; ocean = 50 m mixed layer
def land(T0,days=7,emis=.78,soil=2.5e6*.12):
    n=60; H=11000.; z=(np.arange(n)+.5)*200; rho=1.2*np.exp(-z/8500); C=rho*1005*200; Ta=np.maximum(T0-6.5e-3*z,216.); Ts=T0; s=5.67e-8
    tau=np.exp(-z/2000); tau=tau/tau.sum()*2.4; ep=1-np.exp(-tau*1.66/1.0); dt=600.; out=[]
    for k in range(int(days*D/dt)+1):
        if k%144==0: out.append(Ts)
        B=s*Ta**4; dn=np.zeros(n+1); up=np.zeros(n+1)
        for i in range(n-1,-1,-1): dn[i]=dn[i+1]*(1-ep[i])+ep[i]*B[i]
        win=.12  # atmospheric window
        up[0]=s*Ts**4*(1-win)
        for i in range(n): up[i+1]=up[i]*(1-ep[i])+ep[i]*B[i]
        Ta+=dt*((up[:-1]-up[1:])+(dn[1:]-dn[:-1]))/C
        sh=6.*(Ta[0]-Ts); Ts+=dt*(dn[0]-s*Ts**4+sh)/soil; Ta[0]-=dt*sh/C[0]
        for i in range(n-1):   # turbulence keeps the lowest ~400 m partly mixed; dry convective adjustment above
            if i<1: d=(Ta[i+1]-Ta[i])*.05; Ta[i]+=d; Ta[i+1]-=d
            if Ta[i]-Ta[i+1]>6.5e-3*200: m=(Ta[i]+Ta[i+1])/2; Ta[i]=m+.65; Ta[i+1]=m-.65
    return np.array(out)-273.15
for n,t in (('summer inland 27C',300),('global mean 15C',288),('tropics 27C',300)):
    y=land(t); print('land',n,'C',np.round(y),'F',np.round(y*1.8+32))
print('ocean 50 m mixed layer losing 100-200 W/m2: %.1f-%.1f C in 7 days'%(100*7*D/(50*4.1e6),200*7*D/(50*4.1e6)))
