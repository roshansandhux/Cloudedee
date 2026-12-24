"""Checks for ch.11: time to first aphelion, and how each planet's orbit changes (7 days in a straight line)."""
import numpy as np
from datetime import datetime,timedelta
GM=1.32712440018e20; AU=1.495978707e11; D=86400.
def st(a,e,nu):
    p=a*AU*(1-e*e); r=p/(1+e*np.cos(nu)); return r*np.array([np.cos(nu),np.sin(nu)]), np.sqrt(GM/p)*np.array([-np.sin(nu),e+np.cos(nu)])
def el(R,V):
    r=np.hypot(*R); E=V@V/2-GM/r; h=R[0]*V[1]-R[1]*V[0]; a=-GM/2/E; e=np.sqrt(max(0,1+2*E*h*h/GM**2)); T=2*np.pi*np.sqrt(a**3/GM)/D
    ec=np.arccos(np.clip((1-r/a)/e,-1,1)); M=ec-e*np.sin(ec)
    if R@V<0: M=2*np.pi-M
    return a/AU,e,T,((np.pi-M)%(2*np.pi))/(2*np.pi)*T
R,V=st(1,.0167,np.radians(157)); a,e,T,ta=el(R+V*7*D,V); print('Earth a %.3f e %.3f year %.1f d; first far point %.0f d after return -> %s'%(a,e,T,ta,(datetime(2026,6,16)+timedelta(days=ta)).date()))
for n,a,e in (('Mercury',.387,.2056),('Venus',.723,.0068),('Earth',1,.0167),('Mars',1.524,.0934),('Jupiter',5.203,.0484),('Saturn',9.54,.054),('Neptune',30.07,.0086)):
    T0=365.25*a**1.5; o=[]
    for k in range(72):
        R,V=st(a,e,2*np.pi*k/72); R2=R+V*7*D; E=V@V/2-GM/np.hypot(*R2); o.append(el(R2,V)[:3] if E<0 else (9,9,9e9))
    o=np.array(o); print('%-8s old year %8.1f d  new year %7.1f..%7.1f d (median %+.1f%%)  new e %.3f..%.3f'%(n,T0,o[:,2].min(),o[:,2].max(),(np.median(o[:,2])/T0-1)*100,o[:,1].min(),o[:,1].max()))
