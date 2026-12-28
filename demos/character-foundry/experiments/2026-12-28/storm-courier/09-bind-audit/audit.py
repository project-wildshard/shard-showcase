from pathlib import Path
from collections import Counter
import json,struct,numpy as np,hashlib
root=Path(__file__).resolve().parents[1]
paths=[root/'03-vrm/storm-courier.vrm',root/'08-sewn-coat/storm-courier-sewn.glb']
def unpack(f):
 b=f.read_bytes();L=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:L+20])
 def acc(i,k=16):
  a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];return np.ndarray((a['count'],k),dtype='<f4',buffer=b,offset=L+28+a.get('byteOffset',0)+v.get('byteOffset',0),strides=(v.get('byteStride',k*4),4))
 def local(n):
  if 'matrix' in n:return np.array(n['matrix']).reshape(4,4).T
  x,y,z,w=n.get('rotation',[0,0,0,1]); r=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
  o=np.eye(4);o[:3,:3]=r*np.array(n.get('scale',[1]*3));o[:3,3]=n.get('translation',[0]*3);return o
 ns=g['nodes']; parents={v:i for i,n in enumerate(ns) for v in n.get('children',[])}
 def absolute(i): return (absolute(parents[i]) if i in parents else np.eye(4))@local(ns[i])
 def named(i):return ns[i].get('name',str(i))
 def chain(i):return ((chain(parents[i])+':') if i in parents else '')+named(i)
 s=g['skins'][0]; ids=s['joints']; names=[named(i) for i in ids]; keys=[chain(i) for i in ids]
 worlds=np.stack([absolute(i) for i in ids]); inverse=acc(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
 print(f.name,'absolute root',keys[0],worlds[0].tolist())
 return (hashlib.sha256(b).hexdigest(),names,keys,worlds,inverse)
a,c=map(unpack,paths)
dupA=[k for k,v in Counter(a[1]).items() if v!=1];dupB=[k for k,v in Counter(c[1]).items() if v!=1]
assert not dupA and not dupB
assert set(a[1])==set(c[1])
idx=[a[1].index(n) for n in c[1]]
err=lambda m:float(np.max(np.abs(m)))
# Distinct but constant parent basis: prove on every joint rather than deduce from the node label.
basis=a[3][idx[0]]@np.linalg.inv(c[3][0]); remainder=err(a[3][idx]-basis@c[3]); lhs=[a[2][i].split(':Armature:')[-1] for i in idx];rhs=[t.split('Armature:')[-1] for t in c[2]]
out={'receiverSha':a[0],'donorSha':c[0],'jointCount':len(idx),'jointOrderIdentical':idx==list(range(len(idx))),'hierarchicalPathsIdentical':[a[2][i] for i in idx]==c[2],'maxRawWorldMatrixAbsDifference':err(a[3][idx]-c[3]),'maxRawInverseBindMatrixAbsDifference':err(a[4][idx]-c[4]),'maxRawEffectiveSkinMatrixAbsDifference':err(a[3][idx]@a[4][idx]-c[3]@c[4]),'matchesBelowArmature':lhs==rhs,'donorToReceiverParentBasis':basis.tolist(),'maxAlignedJointMatrixAbsDifference':remainder,'maxAlignedEffectiveSkinMatrixAbsDifference':err(a[3][idx]@a[4][idx]-basis@c[3]@c[4]),'scope':'GLTF JSON and inverse bind audit, not runtime mesh placement or fit. Browser must prove neutral world landmarks and posed vertices.'}
print(json.dumps(out,indent=2));Path(__file__).with_name('raw-audit.json').write_text(json.dumps(out,indent=2)+'\n')
