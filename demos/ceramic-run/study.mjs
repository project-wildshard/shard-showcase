import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {drain,terminal,drainAt,postAt,rand} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search);
const scene=new T.Scene();scene.background=new T.Color(0x8c9baa);scene.fog=new T.FogExp2(0xa0aab0,.019);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.19;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.append(gl.domElement);
scene.add(new T.HemisphereLight(0xcaddec,0x9b7855,2.05));
const low=new T.DirectionalLight(0xffd1a5,3.0);low.position.set(-13,17,11);low.castShadow=true;low.shadow.mapSize.set(2048,2048);
Object.assign(low.shadow.camera,{left:-28,right:25,bottom:-24,top:25,near:.5,far:62});low.shadow.normalBias=.02;scene.add(low);
const rimLight=new T.DirectionalLight(0xb2e8e9,.55);rimLight.position.set(7,4,-17);scene.add(rimLight);
const loader=new GLTFLoader();
const archived=(await loader.loadAsync('../../project/e03-pillar-frame.glb')).scene;
archived.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(archived);
let rng=rand(9130);
const paint=(color,roughness=.94,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const hull=new T.BoxGeometry(1,1,1), pipe=new T.CylinderGeometry(1,1,1,16);
function stage(g,m,x,y,z,w,h,d,ry=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;scene.add(o);return o}
const backdrop=paint(0x4c4d46), rust=paint(0x86532e,.82,.18), edge=paint(0x5e6260,.78,.20), faded=paint(0x979180), floor=paint(0x7a766e);
const apron=stage(hull,floor,0,-.086,0,150,.16,140);
const slabs=[0x999186,0x8d887d,0xa1998d,0x958e7f,0xa8a092,0xa49b8c].map(c=>paint(c));
const bed=new T.Group();
for(let i=-15;i<=15;i++)for(let j=-14;j<=16;j++){
 const o=new T.Mesh(hull,slabs[Math.floor(rng()*6)]);
 o.position.set(i*2.21+(j%2)*1.105,-.032,j*1.47);
 o.scale.set(2.193,.064,1.452);o.receiveShadow=true;bed.add(o);
}
scene.add(bed);
for(let i=0;i<220;i++){
 const x=(rng()-.5)*37,z=(rng()-.5)*28,y=Math.abs(x)>10?.001:.0012;
 const c=i%9?faded:edge;
 const m=stage(hull,c,x,y,z,.032+rng()*.092,.0008,.021+rng()*.052,rng()*3.14);m.castShadow=false;
}
for(const x of [-3.27,3.27])for(let i=-8;i<=7;i++){
 if(i===0||i===1)continue;
 const d=stage(hull,paint(0xaaa089),x,.0006,i*1.67,.056,.0006,.79);d.castShadow=false;
}
// Artwork-neutral distant staging: breaks up the horizon, not part of either catalogue asset.
for(let i=0;i<20;i++){
 const x=-39+i*4.8+rng()*1.0,z=-21-rng()*20,w=4+rng()*4,h=2.2+rng()*4,d=3+rng()*4;
 stage(hull,backdrop,x,h*.5,z,w,h,d);stage(hull,edge,x,h+.12,z,w+.19,.24,d+.22);
 for(let k=0;k<4;k++)stage(hull,k%3?edge:rust,x-w*.39+k*w*.26,h*.53,z+d*.50,.062,h*.75,.09);
 if(i%3===0){const h2=9+rng()*5;stage(pipe,edge,x+1.3,h2*.5,z,.48,h2,.48);stage(pipe,rust,x+1.3,h2-.27,z,.53,.36,.53)}
}
const run=drain(),post=terminal(); run.position.copy(drainAt);post.position.copy(postAt);scene.add(run,post);scene.updateMatrixWorld(true);
const rc=new T.Raycaster(),delta=[run,post], D=V(0,-1,0), F=V(0,0,-1);
function ray(start,dir,max,objs){rc.set(start,dir);rc.far=max;return rc.intersectObjects(objs,true)}
let floorSamples=0,stripChecks=0,railChecks=0;
for(let i=0;i<=124;i++)for(const x of [-2.78,-1.4,0,1.4,2.78]){
 const p=V(x,.72,12-i*.1935);
 const first=ray(p,D,1,[apron,bed,archived])[0]?.point.y;
 const next=ray(p,D,1,[apron,bed,archived,...delta])[0]?.point.y;
 if(!Number.isFinite(first)||!Number.isFinite(next)||Math.abs(first-next)>1e-6)throw Error('Changed apron height '+p.toArray());
 floorSamples++;
}
for(let i=0;i<=53;i++)for(const y of [.14,.40,.67,1.0,1.35,1.7,2.08]){
 const p=V(-2.91+i*.11,y,12);
 if(ray(p,F,24,[archived,...delta]).length)throw Error('New scene or original donor is not open at '+p.toArray());
 stripChecks++;
}
const above=ray(V(0,2.49,3),F,6,[archived]).length;
if(!above)throw Error('Missing legacy suspended screen in the fixture');
for(let i=0;i<14;i++)for(const offset of [-.179,0,.179]){
 const p=V(drainAt.x+.60,1,drainAt.z+(i-6.5)*.514+offset),hit=ray(p,D,1.5,[run])[0]?.point.y;
 if(!Number.isFinite(hit)||hit<.12)throw Error('Missing measured side curb block at '+p.toArray());
 railChecks++;
}
const BB=(o)=>new T.Box3().setFromObject(o,true);
const outer=BB(run).union(BB(post));const nearestOutside=outer.min.x-2.96;
if(nearestOutside<2.4)throw Error('Raceway gets too close to checked opening');
window.study={scope:'E03 static art fit study with exact original pillar GLB and pale apron staging. Not live course geometry, collision, electricity or an encounter update.',
 donor:{file:'e03-pillar-frame.glb',bytes:119388,sha256:'f1a533ecd4413258e67f9a0e387b41e007b462e7a3aa6a81c05ee57ce1a3ae44', archiveFrameCenterXZ:[138.638,-221.816],archiveYawRadians:3.28656,approachFrame:'Coordinates and cameras in the donor local frame; no native placement.'},
 clearStripWidth:5.92,checkHeight:2.08,floorSamples,stripChecks,railChecks,nearestOutside,racewayPosition:drainAt.toArray(),terminalPosition:postAt.toArray()};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-098-ceramic-run-raceway.glb',run],['wsc-prop-157-porcelain-terminal.glb',post]]){
  const o=m.clone(true);o.position.setScalar(0);
  const x=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(x,'')).scene,a=BB(o),b=BB(re);
  if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('GLB re-import bounds drift: '+filename);
  let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;}});
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
run.visible=post.visible=!args.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[8.3,2.45,12.8],[3.1,2.23,1.3],56]:[[9.2,2.7,13.8],[2.51,2.24,1.26],52],
 terminal:tall?[[8.98,1.84,5.62],[7.47,.91,2.69],51]:[[9.12,1.67,5.6],[7.04,.93,2.75],41],
 raceway:tall?[[13.8,9.7,9.55],[5.64,1.3,1.92],50]:[[11.4,8.8,9.9],[3.69,1.42,2.4],51]
};
const [eyePos,target,fov]=poses[args.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.095,155);cam.position.set(...eyePos);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
