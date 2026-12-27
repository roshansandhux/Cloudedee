"""Dinosaur sounds from maths only. PLAN: (line id, seconds after its end, sound, gain)."""
import numpy as np
from scipy.signal import butter,sosfilt
def tone(f,SR,parts): ph=2*np.pi*np.cumsum(f)/SR;return sum(a*np.sin(k*ph) for k,a in parts)
def coo(SR,f0,scale=1.0): # hoo-HOOO-hoo, deep and throaty, mouth shut
    out=np.zeros(int(2.3*scale*SR))
    for a,d,up in [(0,.42,1.0),(.5,.95,1.22),(1.55,.6,.95)]:
        a*=scale;d*=scale;t=np.arange(int(d*SR))/SR;u=t/d;f=f0*up*(1+.10*np.sin(np.pi*u)-.05*u)*(1+.018*np.sin(2*np.pi*(11 if f0<150 else 24)*t))
        y=tone(f,SR,[(1,1),(2,.42),(3,.16),(4,.06)])*np.sin(np.pi*np.clip(u,0,1))**.6;o=int(a*SR);out[o:o+len(y)]+=y[:len(out)-o]
    r=np.random.default_rng(3).standard_normal(len(out));out+=sosfilt(butter(2,[f0*1.5,f0*5],'band',fs=SR,output='sos'),r)*np.abs(out)*.25
    return out/np.abs(out).max()
def thump(SR,d=.7,f=62): t=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*np.cumsum(f*np.exp(-t*3)+26)/SR)+.5*np.sin(4*np.pi*np.cumsum(f*np.exp(-t*3)+26)/SR))*np.exp(-t*7)
def honk(SR,d=1.1): t=np.arange(int(d*SR))/SR;u=t/d;f=300*(1+.5*np.sin(np.pi*u))+12*np.sin(2*np.pi*9*t);return tone(f,SR,[(k,1/k**.8) for k in range(1,12)])*np.sin(np.pi*u)**.5*.35
def chirp(SR):
    y=np.zeros(int(.5*SR))
    for a in(0,.16,.3): t=np.arange(int(.12*SR))/SR;y[int(a*SR):int(a*SR)+len(t)]+=tone(900+700*np.sin(np.pi*t/.12),SR,[(1,1),(2,.4)])*np.sin(np.pi*t/.12)
    return y
def make(n,SR):
    return dict(steve=lambda:coo(SR,92),steveSoft=lambda:coo(SR,82,1.1)*.8,pigeon=lambda:coo(SR,330,.55),thump=lambda:thump(SR),honk=lambda:honk(SR),chirp=lambda:chirp(SR))[n]()
PLAN=[('b9',.35,'steve',.5),('e15',.3,'steveSoft',.16),('h7',.2,'steve',.46),('j10',.05,'steveSoft',.4),('k8',.1,'pigeon',.32),('k13',.15,'thump',.6),('k13',.75,'thump',.75),('k13',1.35,'thump',.9),('d7',.0,'chirp',.1),('e11',.0,'honk',.16),('g10',.2,'chirp',.12)]
