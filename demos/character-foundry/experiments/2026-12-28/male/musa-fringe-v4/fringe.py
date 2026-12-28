import numpy as np,sys
from pathlib import Path
r=np.random.default_rng(98804)
a=np.fromfile(sys.argv[1],'<f4').reshape(-1,24,3);v=a.copy()
def sm(lo,hi,x):
 t=np.clip((x-lo)/(hi-lo),0,1);return t*t*(3-2*t)
t=np.linspace(0,1,24);w=sm(.14,.98,t);w[:4]=0
roots=a[:,0];I=np.flatnonzero((roots[:,2]>.077)&(roots[:,1]>1.861)&(np.arange(len(a))<19000))
n=np.array([-.083,-.066,-.048,-.029,-.008,.012,.034,.057,.078]); ty=np.array([1.799,1.818,1.829,1.840,1.822,1.835,1.824,1.812,1.793]); tz=np.array([.116,.133,.143,.149,.149,.146,.143,.131,.110]);tx=np.array([-.095,-.073,-.059,-.028,-.014,.021,.046,.074,.093]);
for i in I:
 p=a[i];root=p[0];k=np.argmin(abs(root[0]-n));x,y,z=r.normal(0.,1.,3)
 P0=p[3].astype(float)
 P1=P0+np.array([-.007+.021*(k/8),.014,.033])
 P2=np.array([tx[k]*.91+.004*x,ty[k]+.015+.006*y,tz[k]+.004*z+.005])
 P3=np.array([tx[k]+.0051*x,ty[k]+.0058*y,tz[k]+.0044*z])
 for j in range(4,24):
  u=(j-3)/20
  p1=(1-u)**3*P0+3*u*(1-u)**2*P1+3*u*u*(1-u)*P2+u**3*P3
  v[i,j]=p[j]+(p1-p[j])*sm(0,.32,u)
J=np.flatnonzero((np.arange(len(a))<14000)&(roots[:,2]<.064)&(a[:,-1,1]>1.885))
x,y,z=a[J,-1,:].T;d=sm(1.884,1.916,y);vel=.45+.55*np.cos(42*x)**2
v[J,:,0]+=(.021*vel*d)[:,None]*w
v[J,:,1]+=(.004*vel*d)[:,None]*w
v[J,:,2]+=(.022*vel*d)[:,None]*w
assert np.array_equal(a[:,:4],v[:,:4]);v.tofile('Musa-Fractured-Dark-Fringe-V4-probe.f32')
print('changed',len(np.flatnonzero(np.any(a!=v,axis=(1,2)))),'maxstep',np.linalg.norm(v[:,1:]-v[:,:-1],axis=-1).max())
