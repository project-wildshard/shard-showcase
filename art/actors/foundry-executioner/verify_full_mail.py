"""Only the throat mail may differ; preserve every other rendered primitive."""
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
old,new=map(md,(before,after))
old_mail=old.pop('Throat mail | interleaved riveted links')
new_mail=new.pop('Full rings | throat mail')
assert old.keys()==new.keys()
unchanged=0
for name,ps in old.items():
 qs=new[name];assert len(ps)==len(qs)
 for p,q in zip(ps,qs):
  a,b=p['attributes'],q['attributes']
  assert a.keys()==b.keys(),name
  for key,idx in a.items():
   assert payload(before,idx)==payload(after,b[key]),(name,key)
  assert payload(before,p['indices'])==payload(after,q['indices']),name
  assert before[0]['materials'][p['material']]==after[0]['materials'][q['material']],name
  unchanged+=1
def tris(asset,parts):
 return sum(asset[0]['accessors'][p['indices']]['count']//3 for p in parts)
b,a=tris(before,old_mail),tris(after,new_mail)
assert a==64*8*4*2 and a-b<1600
print(json.dumps({'untouchedPrimitives':unchanged,'completeRings':64,'previousMailTriangles':b,'newMailTriangles':a}))
