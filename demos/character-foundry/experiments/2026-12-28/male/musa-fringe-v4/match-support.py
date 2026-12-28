import numpy as np, sys,json
def m(a):return (abs(a[:,:,0])<=.139).all(1)&(a[:,:,1]>=1.57).all(1)&(a[:,:,1]<=1.92).all(1)&(abs(a[:,:,2])<.205).all(1)&(np.linalg.norm(np.diff(a,axis=1),axis=2)<=.037).all(1)
a=np.fromfile(sys.argv[1],'<f4').reshape(-1,24,3);b=np.fromfile(sys.argv[2],'<f4').reshape(-1,24,3)
x,y=m(a),m(b);b[x!=y]=a[x!=y];assert np.array_equal(m(a),m(b))
b.tofile('Musa-Fractured-Dark-Fringe-V4-matched.f32')
d=dict(baseRendered=int(x.sum()),originalCandidateRendered=int(y.sum()),restoredForIdenticalSupport=int((x!=y).sum()),retainedModified=int(np.any(a!=b,axis=(1,2)).sum()),visibleModified=int((np.any(a!=b,axis=(1,2))&x).sum()),scalpRootsExact=bool(np.array_equal(a[:,:4],b[:,:4])))
open('matched-support.json','w').write(json.dumps(d,indent=2));print(d)
