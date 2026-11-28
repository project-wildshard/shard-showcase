"""The two painted rim attributes may change; the mesh and skin cannot."""
from pathlib import Path
import sys,json,struct,math

def read_glb(path):
 b=Path(path).read_bytes()
 assert b[:4]==b'glTF'
 n=struct.unpack_from('<I',b,12)[0]
 return json.loads(b[20:20+n]),b[28+n:]

def payload(asset,index):
 d,b=asset;a=d['accessors'][index];v=d['bufferViews'][a['bufferView']]
 w={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
 sz={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}[a['componentType']]
 assert not a.get('sparse') and not v.get('byteStride')
 off=v.get('byteOffset',0)+a.get('byteOffset',0)
 return b[off:off+w*sz*a['count']]

before,after=map(read_glb,sys.argv[1:3])
md=lambda asset:{m['name']:m['primitives'] for m in asset[0]['meshes']}
old,new=map(md,(before,after));assert old.keys()==new.keys()
proof={}
unchanged=0
for name,ps in old.items():
 qs=new[name];assert len(ps)==len(qs)
 for p,q in zip(ps,qs):
  a,b=p['attributes'],q['attributes']
  assert set(a)==set(b)-{'_WSC_RIM_WEIGHT'},name
  for k,idx in a.items():
   assert payload(before,idx)==payload(after,b[k]),(name,k)
  assert payload(before,p['indices'])==payload(after,q['indices']),name
  unchanged+=1
  if '_WSC_RIM_WEIGHT' in b:
   data=payload(after,b['_WSC_RIM_WEIGHT'])
   v=[x for (x,) in struct.iter_unpack('<f',data)]
   assert len(data)*3==len(payload(after,b['POSITION']))
   assert abs(min(v))<1e-6 and max(v)>.99 and all(-1e-6<=x<=1+1e-6 and math.isfinite(x) for x in v)
   proof[name]={'vertexWeights':len(v),'overHalf':sum(x>.5 for x in v)}
assert set(proof)=={'Pauldron raised crest','Right pauldron | drawn flange'}
print(json.dumps({'unchangedPrimitives':unchanged,'directlyPaintedEdges':proof}))
