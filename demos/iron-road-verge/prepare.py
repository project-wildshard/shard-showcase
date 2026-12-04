"""Verify pinned East Gate files; generate a disposable browser scene."""
from pathlib import Path
from hashlib import sha256
import json

d=Path(__file__).resolve().parent
for p,h in json.loads((d/'pins.json').read_text()).items():
    assert sha256((d.parent.parent / p).read_bytes()).hexdigest()==h,p
src=(d.parent/'east-gate-verge/gate.mjs').read_text()
def patch(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
patch("from './terrain.mjs';","from '../east-gate-verge/terrain.mjs';\nimport {finish, vergeMode} from './verge.mjs';")
patch("scene.add(terrain(),apron(),verge());chalkRoad();","const terrainMesh=terrain(), paved=apron(), raised=verge();\n  scene.add(terrainMesh,paved,raised);chalkRoad();")
patch("180);\n  const vector", "180);\n  let used=0;\n  const vector")
patch("vector.set(x,groundY", "if(vergeMode&&z>=-49&&z<=-4&&Math.abs(x)<26)continue;\n    vector.set(x,groundY")
patch("shrub.setMatrixAt(i,matrix)","shrub.setMatrixAt(used,matrix)")
patch("shrub.setColorAt(i,tint);","shrub.setColorAt(used++,tint);")
patch("shrub.receiveShadow=true;scene.add(shrub);","shrub.count=used;shrub.receiveShadow=true;scene.add(shrub);")
start=src.index("  function frame()")
end=src.index("} catch(e)",start)
src=src[:start]+"""  finish({T,r,scene,sky,camera,terrainMesh,paved,raised,span,left,right,shrub,map,groundY,seeded,modelCount:cache.size});
"""+src[end:]
(d/'context.generated.mjs').write_text(src)
print('Exact East Gate and 15 donor GLBs verified.')
