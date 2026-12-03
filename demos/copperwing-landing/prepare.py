"""Generate the Copperwing spectator preview from exact existing art."""
import hashlib
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
donor = root.parent / 'copperwing-meadow'
pins = {
 'prepare.py': '7ef856d427e26089880d803a4a9d34a5fb93778bcb30de8d16314672442c43f4',
 'study.mjs': '20ae20a72876e42494e02dee58c8980d6037cf75cc5676489327b2f773271da0',
 'kit.mjs': '53e37477a84d62c55ccabf7b72abb859c07b5dd1f13dfcb234d83542677ac0fb',
 'pins.json': '8cdb82a3862eb7b5fca403da3c55f5a586e72c24a9dff399e59c40ed7d1a7a5e',
}
for name, digest in pins.items():
    assert hashlib.sha256((donor / name).read_bytes()).hexdigest() == digest, name
subprocess.run([sys.executable, str(donor / 'prepare.py')], check=True)
text = (donor / 'study.mjs').read_text()
text = text.replace("import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';\n", "")
text = text.replace("import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';\n", "")
text = text.replace("from './kit.mjs';", "from '../copperwing-meadow/kit.mjs';\nimport {landing,walk} from './landing.mjs';")
text = text[:text.index("const catalogPlant=")]
text += """
const originalFinish=scene.getObjectByName('Copperwing original staged finish');
const terrain=scene.children.find(o=>o.isMesh&&o.geometry?.parameters?.width===225&&o.geometry?.parameters?.height===208);
if(!terrain)throw Error('Archived yard base not found');
const walkable=[pad,...paving,originalFinish,terrain];
const art=landing();scene.add(art);scene.updateMatrixWorld(true);
const on=args.get('mode')==='yard',desktop=innerWidth>=600;
art.visible=on;
const top=(x,z)=>hit(V(x,2.9,z),down,3.2,walkable)?.point.y;
let routeSamples=0,minFloor=Infinity,maxFloor=-Infinity,routeObstructions=0,minLaneGap=Infinity;
for(let i=0;i<=120;i++){
 const t=i/120,at=walk.getPointAt(t),dir=walk.getTangentAt(t),n=V(dir.z,0,-dir.x).normalize();
 for(const dx of [-.32,0,.32])for(const dz of [-.32,0,.32]){
  const q=at.clone().addScaledVector(n,dx).addScaledVector(dir,dz),y=top(q.x,q.z);
  if(!Number.isFinite(y)||y<-.078||y>.24)throw Error('Unsupported original spectator floor '+q.toArray());
  if(hit(V(q.x,1.62,q.z),down,1.38,[art,meadow,geology]))routeObstructions++;
  minLaneGap=Math.min(minLaneGap,-12.95-q.x);minFloor=Math.min(minFloor,y);maxFloor=Math.max(maxFloor,y);routeSamples++;
 }
}
if(routeObstructions||minLaneGap<2.0)throw Error('Spectator walking envelope blocked '+[routeObstructions,minLaneGap]);
let evidenceLane=0,sight=0;
for(const x of [-11,0,11])for(let j=0;j<32;j++)for(const y of [.30,1.1,1.75]){
 if(hit(V(x-1.95,y,1+j*1.43),V(1,0,0),3.9,[art]))throw Error('New art on original run-up');
 evidenceLane++;
}
for(const a of [V(-29.51,1.75,51.64),V(-28.8,1.75,52.23),V(-27.76,1.75,51.68)]){
 for(const x of [-11,0,11]){
  const b=V(x,2.24,44),d=b.clone().sub(a);
  if(hit(a,d.clone().normalize(),d.length(),[art]))throw Error('New rail crosses view to original run-up');
  sight++;
 }
}
// Every piece is on one side of the original deck-side envelope, even though
// common materials merge disconnected pieces into the same render mesh.
art.traverse(o=>{
 if(!o.isMesh)return;
 const p=o.geometry.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i);
  if(!(z>49.7&&z<51.1&&x< -25.1||z>55.1&&z<55.85&&x> -23.90))throw Error('New furniture outside its separated pockets '+[x,z]);
 }
});
const positions=Array.from({length:29},(_,i)=>{const p=walk.getPointAt(i/28);return [p.x,top(p.x,p.z)+1.66,p.z]});
window.galleryProof=()=>({...window.study,pathM:walk.getLength(),positions,exposure:renderer.toneMappingExposure,
 collision:{tested:routeSamples,miss:routeObstructions,minLaneGap,grade:[minFloor,maxFloor]},
 newLaneChecks:evidenceLane,railSightChecks:sight,note:'Static spectator art fixture. Camera is not a native controller. Existing pavilion, stone terrace, run-ups, meadow and access untouched.'});
function shoot(from,to,fov){
 camera.aspect=innerWidth/innerHeight;camera.fov=fov;camera.updateProjectionMatrix();
 camera.position.copy(from);camera.lookAt(to);sky.position.set(from.x,0,from.z);
 renderer.render(scene,camera);
}
window.setRouteTime=t=>{
 const p=walk.getPointAt(t),from=V(p.x,top(p.x,p.z)+1.66,p.z);
 const before=V(-30.4,1.55,54.7).sub(from).normalize(),bowl=V(-5,1.82,39.0).sub(from).normalize();
 const blend=T.MathUtils.smoothstep(t,.50,.96);
 const yaw0=Math.atan2(before.z,before.x),yaw1=Math.atan2(bowl.z,bowl.x);
 const yawDelta=Math.atan2(Math.sin(yaw1-yaw0),Math.cos(yaw1-yaw0));
 const yaw=yaw0+yawDelta*blend;
 const aim=V(Math.cos(yaw),T.MathUtils.lerp(before.y,bowl.y-.047,blend),Math.sin(yaw));
 shoot(from,from.clone().add(aim),desktop?53:64);
};
window.setYardDetail=()=>shoot(V(-28.76,1.89,51.94),V(-29.68,1.06,50.32),desktop?48:54);
window.rendererStats=()=>({draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
window.measureAtLowRasterScale=()=>{renderer.setPixelRatio(.40);renderer.setSize(innerWidth,innerHeight,false);};
window.setRouteTime(.49);
document.documentElement.dataset.ready='true';
"""
(root / 'study.generated.mjs').write_text(text)
print('Verified exact Copperwing Meadow and original donor pins.')
