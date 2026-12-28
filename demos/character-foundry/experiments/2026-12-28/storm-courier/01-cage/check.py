from pathlib import Path
import sys,json,struct,numpy as np
f=Path(sys.argv[-1]);R=f.read_bytes(); magic,v,length=struct.unpack_from('<4sII',R);n=struct.unpack_from('<I',R,12)[0]
assert magic==b'glTF' and v==2 and length==len(R)
D=json.loads(R[20:20+n]); B=R[28+n:]
def read(i):
 a=D['accessors'][i];v=D['bufferViews'][a['bufferView']]; d=np.dtype({5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']]);c={'VEC2':2,'VEC3':3,'VEC4':4,'SCALAR':1}[a['type']]
 return np.ndarray((a['count'],c),dtype=d,buffer=B,offset=a.get('byteOffset',0)+v.get('byteOffset',0),strides=(v.get('byteStride',d.itemsize*c),d.itemsize))
new=[]
for m in D['meshes']:
 for p in m['primitives']:
  a=read(p['attributes']['POSITION']); normal=read(p['attributes']['NORMAL']);k=read(p['indices']).reshape(-1,3)
  assert np.all(np.isfinite(a)) and np.all(np.isfinite(normal)) and k.max()<len(a);q=a[k];A=np.linalg.norm(np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]),axis=1)
  new.append(dict(name=m['name'],vertices=len(a),triangles=len(k),degenerate=int(np.sum(A<1e-10))))
print(json.dumps(dict(primitives=len(new),vertices=sum(x['vertices'] for x in new),triangles=sum(x['triangles'] for x in new),degenerateCount=sum(x['degenerate'] for x in new),withoutRig=not D.get('skins'),mesh=new),indent=2))
