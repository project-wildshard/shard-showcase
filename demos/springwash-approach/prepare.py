"""Construct the matched Springwash preview from the exact archived donor."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parent
donor = root.parent / 'springwash-bay'
pins = {
    'study.mjs': 'cb50e2b869adb6218bd0aeb36ad79977ea1a60df2370ee6aba4314612a8f7c5e',
    'kit.mjs': '044fdad0b50082881e751a1ae0739c72de602cc6448876d5428320b905a96d1e',
    'pins.json': '91f0d03e0fba7d825af804320b137c737010b5c483e05ace5cf5020fbd59579f',
}
for f, h in pins.items():
    assert hashlib.sha256((donor / f).read_bytes()).hexdigest() == h, f
for f, h in json.loads((donor / 'pins.json').read_text()).items():
    assert hashlib.sha256((donor / f).read_bytes()).hexdigest() == h, f

source = (donor / 'study.mjs').read_text()
source = source.replace("from './kit.mjs';", "from '../springwash-bay/kit.mjs';\nimport {buildYard,walk} from './courtyard.mjs';")
source = source.replace("import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';\n", "")
source = source[:source.index("window.exportModels=async()=>{")] + source[source.index("// Static grass at the shaded service edge"):]
source = source[:source.index("parts.visible=!args.has('before');")]
source += """
const isNew=args.get('mode')==='yard';
const {surf,decor}=buildYard();scene.add(surf,decor);
scene.updateMatrixWorld(true);
surf.visible=decor.visible=isNew;
const combined=[...added,decor],blocked=[...donor,...combined],down=V(0,-1,0);
let swept=0,blockedSamples=0,edge=Infinity,pathFloor=Infinity,pathPeak=-Infinity;
for(let i=0;i<=120;i++){
 const t=i/120,c=walk.getPointAt(t),dir=walk.getTangentAt(t),n=V(dir.z,0,-dir.x).normalize();
 for(const fd of [-.31,0,.31])for(const sd of [-.36,0,.36]){
  const p=c.clone().addScaledVector(n,sd).addScaledVector(dir,fd);
  edge=Math.min(edge,p.z-6);
  const ground=cast(V(p.x,2.30,p.z),down,2.5,[...surfaces,...added])[0]?.point.y;
  const hit=cast(V(p.x,1.43,p.z),down,1.19,blocked)[0];
  if(!Number.isFinite(ground)||ground<-.024||ground>.29||hit)blockedSamples++;
  pathFloor=Math.min(pathFloor,ground);pathPeak=Math.max(pathPeak,ground);
  swept++;
 }
}
if(blockedSamples||edge<.68)throw Error('Pedestrian corridor clearance failed '+[blockedSamples,edge]);
let preservedCourse=0,preservedBoard=0,firstRingSight=0;
for(let j=0;j<=119;j++)for(const z of [-5.95,-3,0,3,5.95]){
 const p=V(-39+j*.488,.14,z);
 if(cast(p,down,.22,[surf,decor]).length||cast(p,V(0,1,0),3.4,[decor]).length)
   throw Error('Yard intersects protected riding surface '+p.toArray());
 preservedCourse++;
}
for(const e of [V(-2,1.65,8.6),V(0,1.65,7.7),V(2,1.65,8.6)])for(const x of [-.65,0,.65]){
 const d=readPos.clone().add(V(x,0,0)).sub(e);
 if(cast(e,d.clone().normalize(),d.length(),combined).length)throw Error('Changed archived board sightline');
 preservedBoard++;
}
for(const y of [2.35,2.60,2.85]){
 const eye=V(28,y,-1),d=V(-25,3.40,0).sub(eye);
 if(cast(eye,d.clone().normalize(),d.length()-.01,[gantry,timer,arrow,...combined]).length)throw Error('Changed first ring sightline');
 firstRingSight++;
}
const tall=innerWidth<600;
const camera=new T.PerspectiveCamera(tall?62:51,innerWidth/innerHeight,.08,175);
const points=Array.from({length:29},(_,i)=>walk.getPointAt(i/28).toArray());
window.galleryProof=()=>({...window.study,pathM:walk.getLength(),
  positions:points,exposure:1.10,collision:{tested:swept,miss:blockedSamples,laneEdgeMarginM:edge,ground:[pathFloor,pathPeak]},
  newCourseChecks:preservedCourse,newBoardChecks:preservedBoard,firstRingSight,
  note:'Static review geometry; no native riding, race physics, water, or controls were changed or tested. Same base Springwash Bay, camera and exposure in both cuts.'});
window.setRouteTime=(t)=>{
 const eye=walk.getPointAt(t);
 const tang=walk.getTangentAt(t);
 const target=eye.clone().addScaledVector(tang,6);
 const wash=V(7.62,1.32,13.59);
 const mix=T.MathUtils.smoothstep(t,.40,.88)*.92;
 target.y=1.24;target.z+=1.37;target.lerp(wash,mix);
 camera.position.copy(eye).add(V(0,1.66,0));camera.lookAt(target);gl.render(scene,camera);
};
window.setYardDetail=()=>{
 camera.position.copy(V(-6.34,1.83,9.22));camera.lookAt(V(-6.2,.93,12.62));gl.render(scene,camera);
};
window.rendererStats=()=>({draws:gl.info.render.calls,triangles:gl.info.render.triangles});
window.measureAtLowRasterScale=()=>{gl.setPixelRatio(.42);gl.setSize(innerWidth,innerHeight,false);};
window.setRouteTime(.51);
document.documentElement.dataset.ready='true';
"""
(root / 'study.generated.mjs').write_text(source)
print('Verified Springwash donor and all seven binary inputs.')
