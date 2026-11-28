"""Require paint/finish changes only: no geometry, skin, index, or other texture changes."""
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
paint={'Furnace visor | formed eyebrow section','Furnace visor | cut cheek slots'}
changed=set();mat_changes=[];primitives=0
for name,ps in old.items():
 qs=new[name];assert len(ps)==len(qs)
 for p,q in zip(ps,qs):
  a,b=p['attributes'],q['attributes']
  assert a.keys()==b.keys(),name
  for k,idx in a.items():
   x,y=payload(before,idx),payload(after,b[k])
   if x!=y:
    assert name in paint and k=='COLOR_0',(name,k)
    changed.add(name)
  assert payload(before,p['indices'])==payload(after,q['indices']),name
  primitives+=1
  om=before[0]['materials'][p['material']]
  nm=after[0]['materials'][q['material']]
  if om!=nm:
   assert name in paint or nm.get('name')=='09 · Blackened helmet shell steel',name
   mat_changes.append([name,om['name'],nm['name']])
assert changed==paint and len(mat_changes)==3
print(json.dumps({'sameTopologyAndSkinPrimitives':primitives,'onlyPaintedMeshes':sorted(changed),'isolatedMaterialChanges':mat_changes}))
