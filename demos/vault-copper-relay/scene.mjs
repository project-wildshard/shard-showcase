import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,extrude,mat,mesh,rod,seed,relay,lantern} from './kit.mjs';
const cfg=await fetch('../../project/layouts/vault-r2-room.json').then(r=>r.json());
const url=new URL(location.href),view=url.searchParams.get('view')??'open';
const sc=new T.Scene(),ca=new T.PerspectiveCamera(62,1,.04,65);
const r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.32;r.setPixelRatio(Math.min(1.4,devicePixelRatio));
document.body.append(r.domElement);sc.background=new T.Color('#23242c');sc.fog=new T.FogExp2('#34313d',.025);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
sc.environment=pm.fromScene(env,.1).texture;sc.environmentIntensity=.49;env.dispose();pm.dispose();
sc.add(new T.HemisphereLight('#bdc8e4','#595177',.72));
function light(c,i,d,x,y,z){const p=new T.PointLight(c,i,d,2);p.position.set(x,y,z);sc.add(p)}
function spot(c,i,d,src,dst){
 const p=new T.SpotLight(c,i,d,.79,.66,2);p.position.set(...src);p.target.position.set(...dst);sc.add(p,p.target);
}
spot('#d5cdf6',143,22,[.3,4.56,1.45],[6.6,1.63,0]);
spot('#f3bd8c',109,17,[-3,4.51,-.8],[2,2.3,-6.8]);
spot('#e99251',96,15,[2,4.37,2.5],[4,2.61,7.3]);
spot('#a4ddcf',119,15,[12,4.36,0],[8.9,1.06,0]);
const L=new GLTFLoader(),load=async f=>(await L.loadAsync('../../public/assets/wildshard-art/'+f)).scene;
const M=Object.fromEntries(await Promise.all(Object.entries(cfg.donors).map(async ([k,[n]])=>[k,await load(n)])));
const add=(o,x,y,z,a=0)=>{const v=o.clone(true);v.position.set(x,y,z);v.rotation.y=a;sc.add(v);return v};
const seen=[];
let door;
for(const {key,name,local_origin:[x,z,y],yaw} of cfg.placement_recipe){
 if(key==='open'){door=add(M.open,x,y,-z,yaw*Math.PI/180);door.name=name}
 else {const o=add(M[key],x,y,-z,yaw*Math.PI/180);o.name=name;seen.push(o)}
}
const sealed=add(M.closed,7.43,1.006,0,-Math.PI/2);
const threshold=add(await load('vault-r2-threshold.glb'),0,0,0);
const skin=mat('#393038',.91,.22),trim=mat('#77636a',.81,.38),soot=mat('#24252d',.82,.43),brass=mat('#9c6546',.72,.55);
const wire=mat('#674b3e',.72,.53);
const lime=new T.MeshStandardMaterial({color:'#80bca2',emissive:'#388963',emissiveIntensity:.75});
const bricks=[skin,mat('#3e373f',.91,.18),mat('#453b43',.87,.19),mat('#332e3b',.94,.21)];
const rockCanvas=document.createElement('canvas');rockCanvas.width=rockCanvas.height=256;
const ctx=rockCanvas.getContext('2d');ctx.fillStyle='#888888';ctx.fillRect(0,0,256,256);
for(let i=0;i<9500;i++){const v=35+Math.floor(seed(i+18)*160);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.globalAlpha=.15+seed(i+31)*.52;ctx.fillRect(seed(i*7)*256,seed(i*19)*256,1+3*seed(i*27),1.4)}
const r3=await fetch('../../project/layouts/e10c-vault-room-03-study.json').then(r=>r.json());
const ladder=add(await load(r3.donors.ladder.file),14.56,.875,0,-Math.PI/2);
ladder.name='Pinned first Room 3 ladder';
const grit=new T.CanvasTexture(rockCanvas);grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.repeat.set(2.1,1.6);grit.anisotropy=8;
for(const b of [...bricks,trim,soot,brass]){b.bumpMap=grit;b.bumpScale=.052}
for(const key of ['plate','open','closed','bay']){
 const mats=new Set();M[key].traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m)});
 for(const m of mats){
  if(/cyan/i.test(m.name))continue;
  m.bumpMap=grit;m.bumpScale=key==='plate'?.019:.034;
  m.color.multiplyScalar(key==='plate'?.71:.56);m.metalness=Math.max(m.metalness,.45);
  m.roughness=Math.max(m.roughness,.54);
 }
}
const d=new T.Group();
box(d,soot,0,4.93,0,16.3,.30,16.45);
for(const x of [-6.11,-2.0,2.0,6.1]){
 box(d,trim,x,4.61,0,.27,.38,16.2);
 for(const z of [-6.9,6.9]){
  const alt=extrude(d,trim,[[-.22,0],[.22,0],[.28,.5],[.11,1.2],[-.11,1.2],[-.28,.5]],.26,.037);
  alt.position.set(x,3.62,z);alt.rotation.x=z<0?.45:-.45;
 }
}
for(const s of [-1,1]){
 box(d,soot,7.778,2.85,s*5.48,.31,3.66,5.32);
 for(let i=0;i<7;i++)for(let k=0;k<4;k++){
  const z=s*(3.0+k*1.36+(i%2)*.15),y=1.32+i*.47;
  box(d,bricks[(i+2*k)%4],7.579,y,z,.14,.437,1.26+(seed(i*17+k)-.5)*.07);
 }
 box(d,brass,7.446,3.63,s*5.53,.07,.09,4.51);
 const f=extrude(d,soot,[[-1.35,0],[1.35,0],[1.35,.31],[1.12,.43],[-1.12,.43],[-1.35,.31]],.07,.012);
 f.rotation.y=-Math.PI/2;f.position.set(7.39,3.72,s*4.07);
 for(const z of [3.0,3.08,3.164,3.325,3.56,3.64,3.73,3.98,4.19,4.29,4.36]) box(d,brass,7.30,3.89,s*z,.024,.127,.025);
 box(d,soot,0,3.82,s*8.30,16.1,.19,.48);
 for(const y of [4.22,4.36]){
  rod(d,wire,[-7.79,y,s*7.93],[7.63,y,s*7.93],.045,.045,9);
  for(const x of [-6.8,-4.9,-1.9,1.8,4.8,6.81])rod(d,brass,[x-.05,y,s*7.93],[x+.05,y,s*7.93],.066,.066,9);
 }
 for(const x of [5.28,5.61,5.94,6.27,6.60,6.93]){
  const m=box(d,brass,x,1.009,s*1.44,.20,.008,.105);m.rotation.y=s*.35;
 }
 box(d,lime,7.346,3.58,s*2.66,.026,.05,.26);
 // Illustrative walls past the exact first tread; they depict no climb geometry.
 for(const x of [11.4,13.95,16.6])box(d,bricks[1],x,2.83,s*1.82,2.52,3.66,.22);
}
box(d,soot,-8.14,2.85,0,.32,3.61,16.47);
box(d,soot,7.95,4.45,0,.39,.56,6.14);
box(d,bricks[1],16.8,3.05,0,.22,4.2,3.6);
box(d,bricks[0],14.9,.87,0,4.02,.27,3.6);
box(d,soot,14.91,2.56,0,.29,3.1,1.81);
box(d,trim,16.16,4.25,0,2.68,.40,3.2); // illustrative shelf beyond the pinned tread
for(const z of [-1.39,1.39]){
 box(d,lime,13.8,3.78,z,.69,.045,.056);
 rod(d,brass,[12.9,1.65,z],[12.9,3.85,z],.031,.031,8);
}
light('#9addbd',20,5,13.56,3.47,.86);
sc.add(batch(d));
const fixtures=[];
for(const [x,y,z,a] of [[3.35,1.42,-7.39,0],[3.21,1.42,7.40,Math.PI],[-3.05,1.42,-7.42,0]])fixtures.push(add(relay(),x,y,z,a));
for(const [x,y,z,a] of [[5.15,2.33,-7.38,0],[.72,2.27,-7.41,0],[5.20,2.35,7.40,Math.PI],[6.96,2.21,-2.52,-Math.PI/2],[6.96,2.21,2.52,-Math.PI/2],[-5.3,2.34,7.40,Math.PI]]){
 fixtures.push(add(lantern(),x,y,z,a));
 light('#ffbb68',12.5,4.4,x+.68*Math.sin(a),y+.46,z+.68*Math.cos(a));
}
sc.updateMatrixWorld(true);
const ray=new T.Raycaster(),v=(...p)=>new T.Vector3(...p);
const isFloor=seen.filter(o=>o.name.startsWith('R2 floor')||o.name.startsWith('Exact R3 tread'));isFloor.push(threshold);
let expected=0,floorHits=0,worst=0,worstAt=null,thresholdWorst=0;
for(let i=0;i<=87;i++)for(let j=-4;j<=4;j++){
 const x=4.18+i*.10,z=j*.1125;
 ray.set(v(x,1.42,z),v(0,-1,0));expected++;
 const h=ray.intersectObjects(isFloor,true)[0];if(h){floorHits++;const e=Math.abs(h.point.y-1.006);if(e>worst){worst=e;worstAt=[x,z,h.point.y]};if(x>7.91&&x<10.28)thresholdWorst=Math.max(thresholdWorst,e)}
}
let openBlocks=0,sealedBlocks=0,fixtureBlocks=0;
for(let z=-.6;z<=.61;z+=.15)for(const h of [.08,.55,1.05,1.7,2]){
 ray.set(v(4.18,1.006+h,z),v(1,0,0));ray.far=8.7;
 openBlocks+=+!!ray.intersectObject(door,true).length;
 sealedBlocks+=+!!ray.intersectObject(sealed,true).length;
 fixtureBlocks+=+!!ray.intersectObjects(fixtures,true).length;
}
door.visible=view!=='sealed';sealed.visible=!door.visible;
const poses={
 open:[[.97,2.65,1.78],[7.93,2.52,.03]],
 sealed:[[4.31,2.55,-.49],[7.62,2.57,.02]],
 relay:[[.74,2.43,-4.13],[3.74,2.58,-7.41]]
};
function render(){
 const [eye,aim]=poses[view]??poses.open;
 ca.position.set(...eye);ca.lookAt(...aim);ca.aspect=innerWidth/innerHeight;
 ca.fov=ca.aspect<.8?74:59;ca.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);r.render(sc,ca);
}
addEventListener('resize',render);render();
window.copperProof=()=>({view,floor:expected,floorHits,worst,worstAt,thresholdWorst,openBlocks,sealedBlocks,fixtureBlocks,pose:poses[view],door:door.visible?'open':'closed',triangles:r.info.render.triangles,draws:r.info.render.calls});
document.documentElement.dataset.ready='true';
