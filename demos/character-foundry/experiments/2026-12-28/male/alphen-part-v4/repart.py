import numpy as np,sys
from pathlib import Path
def sm(a,b,x):
 k=np.clip((x-a)/(b-a),0,1);return k*k*(3-2*k)
a=np.fromfile(sys.argv[1],'<f4').reshape(-1,24,3);v=a.copy();assert a.shape==(24500,24,3)
r=np.random.default_rng(841771)
t=np.linspace(0,1,24);w=sm(.14,1,t);w[:4]=0
counts={}
for i in range(15200,18600):
 p=a[i];x,y,z=p[0]
 side=-1. if x<.012 else 1.
 d=abs(x-.012); group=int(np.searchsorted([.016,.036],d))
 dx,dy,dz=r.normal(0.,1.,3)
 P0=p[3].astype(float)
 P1=P0+np.array([side*(.013+.007*group),.017+.006*(group==0),.026-.004*group])
 P2=np.array([side*([.041,.066,.091][group]+.0042*dx),[1.747,1.724,1.704][group]+.004*dy,[.148,.131,.108][group]+.0039*dz])
 P3=np.array([side*([.069,.087,.098][group]+.0048*dx),[1.692,1.674,1.651][group]+.0046*dy+(.010 if side>0 else -.003),[.130,.105,.070][group]+.0041*dz])
 for j in range(4,24):
  u=(j-3)/20
  q=(1-u)**3*P0+3*u*(1-u)**2*P1+3*u*u*(1-u)*P2+u**3*P3
  v[i,j]=p[j]+(q-p[j])*sm(0,.38,u)
 counts[(side,group)]=counts.get((side,group),0)+1
I=np.flatnonzero((np.arange(len(a))<15200)&(a[:,-1,1]>1.793))
J=a[I,-1,:]; x,y,z=J.T; d=sm(1.793,1.842,y)
v[I,:,1]-=(.024*d)[:,None]*w
v[I,:,0]+=((.007*np.tanh((x-.013)/.025))*d)[:,None]*w
v[I,:,2]+=(.016*d)[:,None]*w
# Trim the remaining sharp near-ear tips outside the side contour only.
I=np.flatnonzero((np.arange(len(a))<15200)&(abs(a[:,-1,0])>.091)&(a[:,-1,1]<1.745)&(a[:,0,1]<1.762))
x,y,z=a[I,-1,:].T;d=sm(.091,.108,abs(x))
v[I,:,0]-=(.006*np.sign(x)*d)[:,None]*w
v[I,:,1]+=(.006*d)[:,None]*w
v[I,:,2]-=(.009*d)[:,None]*w
assert np.array_equal(a[:,:4],v[:,:4]);v.tofile('Alphen-Offset-Part-V4-probe.f32')
print(counts,'changed',int(np.any(a!=v,axis=(1,2)).sum()),'maxstep',np.linalg.norm(v[:,1:]-v[:,:-1],axis=-1).max())
