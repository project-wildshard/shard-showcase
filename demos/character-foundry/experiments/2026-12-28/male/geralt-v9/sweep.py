import numpy as np
from pathlib import Path
import sys
a=np.fromfile(sys.argv[1],'<f4').reshape(-1,24,3);v=a.copy();rng=np.random.default_rng(54298);xs=np.arange(43700,45072)
def sm(lo,hi,x):q=np.clip((x-lo)/(hi-lo),0,1);return q*q*(3-2*q)
count={}
for i in xs:
 old=a[i];sign=float(np.sign(old[0,0])); q=rng.random()
 # Unequal layered clusters curve around the outer ear before falling behind
 # its helix, leaving two shorter breaks and one slimmer, trailing lock.
 group=int(np.searchsorted([.31,.70],q));count[str((sign,group))]=count.get(str((sign,group)),0)+1
 rj=rng.normal(0.,1.,3)
 P0=old[3].astype(float);P1=P0+(old[4]-old[2])*2.10
 yy=[1.749,1.706,1.670][group]+.0045*rj[1]+(.006 if sign>0 else -.003)
 zz=[-.041,-.065,-.093][group]+.0048*rj[2]+(.005 if sign<0 else 0)
 xx=[.091,.089,.091][group]+.0032*rj[0]+(.003 if sign<0 else 0)
 p2=np.array([sign*(.123+.003*rj[0]),[1.747,1.713,1.676][group]+.009*rj[1],[-.008,-.017,-.035][group]+.0058*rj[2]])
 p3=np.array([sign*xx,yy,zz])
 for k in range(4,24):
  t=(k-3)/20
  p=(1-t)**3*P0+3*t*(1-t)**2*P1+3*t*t*(1-t)*p2+t**3*p3
  p[0]+=sign*.0021*np.sin(t*np.pi*2)*(1-t)*(group/2+.4)
  v[i,k]=old[k]+(p-old[k])*sm(0.0,.26,t)
print('groups',count,'max segment length',np.linalg.norm(v[:,1:]-v[:,:-1],axis=-1).max())
assert np.array_equal(a[:43700],v[:43700]);assert np.array_equal(a[:,:4],v[:,:4])
v.tofile('Geralt-Tucked-Silver-Clusters-V9-probe.f32')
