"""Build deterministic A/B contexts and retain the two pinned ancestor studies."""
from pathlib import Path
from hashlib import sha256
import json
d=Path(__file__).resolve().parent
p=json.loads((d/'pins.json').read_text())
for name,expected in p.items():
    path=d/(name if name.startswith('../../') else '../../public/assets/wildshard-art/'+name)
    assert sha256(path.read_bytes()).hexdigest()==expected, name
src=(d/'../rook-parade/scene.mjs').read_text()
def set_one(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b,1)
set_one("'./kit.mjs'","'../rook-parade/kit.mjs';\nimport {overlay} from './study.generated.mjs';\nimport {display,reducePaving} from './sluice.mjs'")
set_one("const all=new T.Group(),blocked=[]", "const variant=new URLSearchParams(location.search).get('mode')!=='v499';\nconst all=new T.Group(),blocked=[]")
set_one("const paved=batch(floor);scene.add(paved);","const paved=batch(floor);scene.add(paved);if(variant)reducePaving(scene,paved,pavers);")
set_one("  tile(detail,walnut,x,1.64,.039", "  if(variant&&rook&&x===2.2){display(detail,x);continue;}\n  tile(detail,walnut,x,1.64,.039")
set_one(",'wsc-gear-001-sword','wsc-gear-003-bow','wsc-gear-002-spear'","")
set_one(',pine,sword,bow,spear]',',pine]')
a=src.index('for(const [o,x,y,z,angle] of [[spear')
b=src.index('function instance(',a)
src=src[:a]+src[b:]
idx=src.index('const views={\n street:')
src=src[:idx]+'''await overlay({T,scene,camera,renderer:r,placeAligned,paved,blocked,roots,counterCenter,sun,sky,flowers,barrel});
'''
(d/'context.generated.mjs').write_text(src)
old=(d/'../rook-approach/study.mjs').read_bytes()
assert sha256(old).hexdigest()=='9ebeedfe1ad065201c9cccd13776aba3833eabf4dbed92dcc3ef862dd655faa8'
src=old.decode()
src="import {buildLandmark,instanceBarrelPair} from './sluice.mjs';\nimport {batch} from '../rook-parade/kit.mjs';\n"+src
set_one("after=opt.get('mode')!=='before'","after=true, variant=opt.get('mode')!=='v499'")
set_one('  scene.add(layers,verge);','  if(variant){const v=batch(verge);for(const o of v.children)o.castShadow=false;scene.add(layers,v);}else scene.add(layers,verge);')
set_one(' scene.updateMatrixWorld(true);',' if(variant){instanceBarrelPair(scene,dress[1],dress[2]);dress.push(buildLandmark(scene));}\n scene.updateMatrixWorld(true);')
set_one("   if(opt.has('play'))t=Math.min((ms-start)/7800,1);","   if(opt.has('play'))t=(opt.has('reverse')?1-Math.min((ms-start)/7800,1):Math.min((ms-start)/7800,1));")
set_one("if(t<1&&opt.has('play'))","if(ms-start<7800&&opt.has('play'))")
set_one(' window.galleryProof=()=>({after,pathM:', ' window.rendererStats=()=>({draws:r.info.render.calls,triangles:r.info.render.triangles});\n window.galleryProof=()=>({variant,after,pathM:')
(d/'study.generated.mjs').write_text(src)
