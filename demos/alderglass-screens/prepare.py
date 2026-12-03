"""Material study: regenerate a local browser entry from pinned v503 sources."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parent
donor = root.parent / 'alderglass-framed'
pins = {
    'study.mjs': '62c528634c5b2a6c564381c7c1b8ed9b97e1b7f2b7f1cae20d45bca46eca9669',
    'framing.mjs': 'b5f33e8f00a18c333c8b966335de2e8ffaefc7c7c75e15d8976670684e60966b',
    'kit.mjs': 'f4bd4a8813eb45d209a72c85b2d35fb7cabcab68fd6717339b88316ea79dc43e',
    'pins.json': '5cba3c4f223e19322bf3efc9adda6780ad4be5ac0ed2a774b868c48030563f97',
}
for name, digest in pins.items():
    assert hashlib.sha256((donor / name).read_bytes()).hexdigest() == digest, name
for name, digest in json.loads((donor / 'pins.json').read_text()).items():
    assert hashlib.sha256((donor / name).read_bytes()).hexdigest() == digest, name

text = (donor / 'study.mjs').read_text()

def inject(before, after):
    global text
    assert text.count(before) == 1, before
    text = text.replace(before, after)

inject("import {framing} from './framing.mjs';", """import {framing} from '../alderglass-framed/framing.mjs';
import {refinishSource} from './patina.mjs';""")
inject("from './kit.mjs';", "from '../alderglass-framed/kit.mjs';")
inject("on=p.get('mode')!=='control'", "on=true, finish=p.get('mode')==='refinished'")
inject("const clones=[];", """const archiveFinish=refinishSource(source.scene,finish);
const materialShape=archiveFinish.shape;
const clones=[];""")
inject("scene.add(model);clones.push({row,model});",
       "archiveFinish.apply(model,row.ordinal);scene.add(model);clones.push({row,model});")
inject("window.galleryProof=()=>({...window.study,", """const chosen=clones.reduce((min,f)=>Math.hypot(f.model.position.x-20,f.model.position.z+21)<Math.hypot(min.model.position.x-20,min.model.position.z+21)?f:min);
window.galleryProof=()=>({...window.study,materialShape,screenDetail:chosen.row.ordinal,
 screenPlacements:clones.map(({row,model})=>[row.ordinal,model.position.toArray(),model.rotation.y]),
""")
inject("Archived browser art study. Both cuts use identical basin meshes, encounter fixture, floor heights and camera.",
       "Material-only browser study. Both cuts use the same authored terrain, screen geometry, lights, floor heights and camera.")
inject("window.rendererStats=()=>", """window.setClothDetail=()=>{
 const eye=chosen.model.localToWorld(v(portrait?1.25:2.85,3.18,portrait?7.35:8.4));
 const target=chosen.model.localToWorld(v(-.26,4.33,0));
 camera.position.copy(eye);camera.lookAt(target);
 engine.render(scene,camera);
};
window.rendererStats=()=>""")
(root / 'study.generated.mjs').write_text(text)
print('Verified v503 source and archive; generated edited materials preview.')
