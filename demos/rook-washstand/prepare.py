"""Derive the local browser entry from the archived stage without modifying upstream."""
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
set_one("'./kit.mjs'","'../rook-parade/kit.mjs';\nimport {overlay} from './study.mjs'")
set_one(",'wsc-gear-001-sword','wsc-gear-003-bow','wsc-gear-002-spear'","")
set_one(',pine,sword,bow,spear]',',pine]')
a=src.index('for(const [o,x,y,z,angle] of [[spear')
b=src.index('function instance(',a)
src=src[:a]+src[b:]
idx=src.index('const views={\n street:')
src=src[:idx]+'''await overlay({T,scene,camera,renderer:r,loader,place,placeAligned,bbox,paved,blocked,roots,counterCenter,total,hits,min,max,clearance});
'''
(d/'context.generated.mjs').write_text(src)
