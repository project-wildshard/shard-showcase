"""Measure static export size, triangle count, material batches and wall clearance."""
import json,struct,sys
from pathlib import Path
root=Path(sys.argv[1]);results=[]
for name in ('duplex-strainer','gauge-manifold'):
    b=(root/(name+'.glb')).read_bytes()
    assert b[:4]==b'glTF' and len(b)<=200000,name
    doc=json.loads(b[20:20+struct.unpack_from('<I',b,12)[0]])
    assert not doc.get('skins') and not doc.get('animations'),name
    mesh=doc['meshes']
    assert all(not any(k in o for k in ('translation','rotation','scale','matrix')) for o in doc['nodes'])
    primitives=[p for m in mesh for p in m['primitives']]
    assert len(primitives)<=9
    triangles=sum(doc['accessors'][p['indices']]['count']//3 for p in primitives)
    z_front=max(doc['accessors'][p['attributes']['POSITION']]['max'][2] for p in primitives)
    wall_front=-11.13+z_front
    assert triangles<=14000 and wall_front< -10.5
    results.append(dict(model=name,bytes=len(b),triangles=triangles,materialBatches=len(primitives),
          foremostWallZ=round(wall_front,4),playableEdgeZ=-10.5))
print(json.dumps(results,indent=2))
