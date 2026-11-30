import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,pressureBank,inspectionLamp,rod,seed} from './kit.mjs';

const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.025,40);
const r=new T.WebGLRenderer({antialias:true});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.16;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
scene.background=new T.Color('#121d21');
scene.fog=new T.FogExp2('#283f43',.028);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
scene.environment=pm.fromScene(env,.09).texture;scene.environmentIntensity=.40;env.dispose();pm.dispose();
scene.add(new T.HemisphereLight('#aecfe7','#503c2a',.55),new T.AmbientLight('#b2aba0',.173));
function point(color,intensity,range,x,y,z){
 const p=new T.PointLight(color,intensity,range,2);p.position.set(x,y,z);scene.add(p);return p;
}
function spot(color,i,dist,angle,x,y,z,a,b,c){
 const s=new T.SpotLight(color,i,dist,angle,.48,2);s.position.set(x,y,z);s.target.position.set(a,b,c);scene.add(s,s.target);
}
spot('#accfd9',39,13,.87,0,4.42,1.8,0,.2,-2.85);
spot('#e6b888',34,10,.96,-1.6,4.32,-4.42,0,1.45,-5.58);
point('#86d5e8',13,5,.24,2.8,4.48);
point('#f7a55a',9.6,4,-2.33,1.71,1.98);

const loader=new GLTFLoader(),names=['e10a-vault-arrival-shell','wsc-prop-063-round-vault-bulkhead','e10a-vault-return-pedestal'];
const files=await Promise.all(names.map(async name=>(await loader.loadAsync('../../public/assets/wildshard-art/'+name+'.glb')).scene));
function add(o,x,y,z,a=0){
 const v=o.clone(true);v.position.set(x,y,z);v.rotation.y=a;scene.add(v);return v;
}
// Exact arrival shell and original companion poses, in its meter-space room coordinates.
// Three z=-Blender y. Referenced world origin is [166,-38,-83].
const room=add(files[0],0,0,0),door=add(files[1],0,0,-5.62),returnPed=add(files[2],-3.38,0,3.79,Math.PI/2);
const dark=mat('#242e31',.77,.44), trim=mat('#537173',.61,.45), darkCopper=mat('#8a5639',.68,.42), floorInset=mat('#63584b',.82,.30);
const gasket=mat('#253032',.92,.20), glow=new T.MeshStandardMaterial({color:'#68d3d5',emissive:'#30b6c6',emissiveIntensity:.45,roughness:.55});
const dust=mat('#5b6b65',.96);
function weatherMap(){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');g.fillStyle='#a8a398';g.fillRect(0,0,512,512);
 for(let i=0;i<11000;i++){
  const s=seed(37*i),x=seed(43*i+6)*512,y=seed(79*i+7)*512;
  g.fillStyle=i%2?'#ddd6bf':'#3a3e3e';g.globalAlpha=.03+s*.24;g.fillRect(x,y,.3+s*2.25,.29+s*1.4);
 }
 for(let i=0;i<130;i++){
  const s=seed(13*i+7),x=seed(47*i+4)*512,y=seed(109*i)*512;
  g.fillStyle=i%2?'#d4c7ae':'#505454';g.globalAlpha=.05+s*.115;
  g.beginPath();g.ellipse(x,y,7+s*38,.75+s*5,s*6.28,0,6.28);g.fill();
 }
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=8;
 return m;
}
const veneer=weatherMap();
room.traverse(o=>{
 if(!o.isMesh)return;
 for(const m of Array.isArray(o.material)?o.material:[o.material]){
  if(!/cast tread|pressure-blue|graphite/.test(m.name))continue;
  m.map=veneer;m.bumpMap=veneer;m.bumpScale=.021;
  m.color.multiplyScalar(1.39);
 }
});
const group=new T.Group();
for(const s of [-1,1]){
 for(const z of [-4,-1.45,1.15,3.8]){
  box(group,dark,s*5.32,.12,z,.38,.13,1.97);
  for(const x of [s*5.30,s*5.47]){
   rod(group,darkCopper,[x,.205,z-.97],[x,.205,z+.97],.031,.031,7);
  }
  for(let k=0;k<5;k++)box(group,gasket,s*5.15,.018,z-.82+k*.26,.083,.032,.093);
 }
 for(const z of [-4.28,-2.76,-1.25,0.3,1.8,3.2,4.66]){
  const stripe=box(group,knot(z)?trim:floorInset,s*2.36,.006,z,.176,.010,.36);
  stripe.rotation.y=s*.08;
 }
 for(const x of [s*2.78,s*4.14]){
  box(group,dark,x,1.48,-5.421,.16,2.50,.088);
  box(group,trim,x,2.730,-5.379,.25,.048,.101);
  for(let k=0;k<5;k++)box(group,floorInset,x,.53+k*.442,-5.362,.112,.068,.044);
 }
 box(group,dark,s*3.47,.279,-5.404,2.25,.163,.089);
 box(group,darkCopper,s*3.38,.423,-5.408,1.81,.046,.086);
 for(let j=0;j<6;j++){
  const z=-4.4+j*1.76;
  box(group,dark,s*4.7,3.933,z,.765,.128,1.48);
  for(let i=0;i<8;i++)box(group,i%4===0?trim:gasket,s*4.7,3.859,z+(i-3.5)*.099,.595,.037,.039);
  if(j%2===0)box(group,glow,s*4.29,3.91,z,.034,.036,1.25);
 }
}
function knot(z){return Math.abs(z)<1.6}
for(let i=0;i<180;i++){
 const z=(seed(i*19+1)-.5)*9.6,x=(seed(i*45+18)-.5)*8.8;
 if(Math.abs(x)<1.34)continue;
 const o=box(group,i%3?dust:gasket,x,.0005,z,.013+seed(i*29)*.045,.002,.014+seed(i*37)*.17);
 o.rotation.y=(seed(i*13)*2-1)*.44;
}
scene.add(batch(group));
const stations=[],lights=[];
const bank=pressureBank(),cage=inspectionLamp();
stations.push(add(bank,-4.69,.22,.78,Math.PI/2-.12));stations.push(add(bank,4.80,.19,-3.54,-Math.PI/2+.12));
for(const [x,y,z,q] of [[-5.35,1.86,2.5,Math.PI/2],[5.35,1.86,2.5,-Math.PI/2],
 [-4.85,1.58,.77,Math.PI/2],[4.96,1.61,-3.59,-Math.PI/2],[-2.22,1.69,-5.18,0],[2.22,1.69,-5.18,0]]){
 lights.push(add(cage,x,y,z,q));
 const off=new T.Vector3(0,.29,.33).applyAxisAngle(new T.Vector3(0,1,0),q);
 point('#ffad64',8.2,3.15,x+off.x,y+off.y,z+off.z);
}
scene.updateMatrixWorld(true);
const raycaster=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
let n=0,count=0,near=Infinity,min=Infinity,max=-Infinity;
for(let k=0;k<=48;k++)for(let j=-6;j<=6;j++){
 p.set(j*.175,1.35,4.90-k*.201);raycaster.set(p,down);
 const concrete=raycaster.intersectObject(room,true)[0];n++;
 if(concrete){count++;min=Math.min(min,concrete.point.y);max=Math.max(max,concrete.point.y)}
}
const fixtures=[...stations,...lights].map(v=>new T.Box3().setFromObject(v,true));
for(const f of fixtures)near=Math.min(near,Math.min(Math.abs(f.min.x),Math.abs(f.max.x))-1.128);
const doorBounds=new T.Box3().setFromObject(door,true),returnBounds=new T.Box3().setFromObject(returnPed,true);
const views={
 arrival:{from:[.05,1.73,5.17],to:[0,1.95,-5.25]},
 aperture:{from:[-2.87,1.58,-2.53],to:[.45,1.55,-5.45]},
 instruments:{from:[-2.39,1.49,2.01],to:[-4.69,1.20,.79]}
};
const view=new URLSearchParams(location.search).get('view')??'arrival',preset=views[view]??views.arrival;
function render(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...preset.from);camera.lookAt(...preset.to);
 r.setSize(innerWidth,innerHeight);r.render(scene,camera);
}
window.addEventListener('resize',render);render();
window.galleryProof=()=>({view,probes:n,hits:count,lowestFloor:min,highestFloor:max,fixtureAisleClearance:near,doorLocalZ:door.position.z,
 doorFrontZ:doorBounds.max.z,returnConsoleXMin:returnBounds.min.x,stations:stations.length,lamps:lights.length,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
