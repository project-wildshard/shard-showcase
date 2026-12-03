"""Expose the archived review scene without modifying the tracked originals."""
import json,hashlib
from pathlib import Path
here=Path(__file__).resolve().parent
pins=json.loads((here/'pins.json').read_text())
root=here.parent.parent
for name,sha in pins.items():
 p=(here/name) if name.startswith('../../') else root/'public/assets/wildshard-art'/name
 assert hashlib.sha256(p.read_bytes()).hexdigest()==sha,name
ref=here.parent/'park-gate-verge'
def rep(s,a,b):
 assert s.count(a)==1,a
 return s.replace(a,b)
o=(ref/'overlook.mjs').read_text()
o=rep(o,'land.position.set(-42,0,53);','land.name="Copperwing existing west berm";land.position.set(-42,0,53);')
o=rep(o,'scene.add(batch(floor));','const finish=batch(floor);finish.name="Copperwing original staged finish";scene.add(finish);')
(ref/'meadow-overlook.generated.mjs').write_text(o)
s=(ref/'scene.mjs').read_text()
s=rep(s,"from './overlook.mjs'","from './meadow-overlook.generated.mjs'")
s=rep(s,"overlook=query.has('overlook')","overlook=true")
s=rep(s,"document.documentElement.dataset.ready='true';","export const stage={scene,camera,renderer,sky,sun,pad,paving,overlookProof,lanes};")
(ref/'meadow-host.generated.mjs').write_text(s)
