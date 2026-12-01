import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p),origin=[115.5,76],L=(x,y,z)=>V(x-origin[0],y,z-origin[1]);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.06,210),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.16;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
document.body.append(r.domElement);scene.fog=new T.FogExp2('#a1aeb1',.018);
const pm=new T.PMREMGenerator(r),env=new RoomEnvironment();scene.environment=pm.fromScene(env).texture;scene.environmentIntensity=.32;env.dispose();pm.dispose();
const sky=new Sky();sky.scale.setScalar(155);const U=sky.material.uniforms;U.sunPosition.value.set(-5,2,5);U.turbidity.value=4;U.rayleigh.value=2.5;U.mieCoefficient.value=.008;scene.add(sky);
scene.add(new T.HemisphereLight('#c4dae6','#86715b',.93));
const sun=new T.DirectionalLight('#ffcf99',2.69);sun.position.set(-31,20,20);sun.target.position.set(-5,0,0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.036;
Object.assign(sun.shadow.camera,{left:-37,right:37,top:33,bottom:-31,far:96});scene.add(sun,sun.target);
const loader=new GLTFLoader(),load=async f=>(await loader.loadAsync(f)).scene;
const [d,proof,house,crown,panel,small]=await Promise.all([
 fetch('./archive-e6.json').then(x=>x.json()),fetch('../../project/layouts/e6-duel-cover.json').then(x=>x.json()),
 load('wsc-module-073-porcelain-switchhouse.glb'),load('wsc-prop-124-insulator-crown.glb'),
 load('../../public/assets/wildshard-art/e6-sight-screen.glb'),load('../../public/assets/wildshard-art/e6-low-cover-return.glb')]);
function add(o,at,yaw=0){o.position.copy(at);o.rotation.y=yaw;scene.add(o);o.traverse(c=>{if(c.isMesh)c.castShadow=c.receiveShadow=true;});return o}
add(house,V(0,0,0),-Math.PI/2);add(crown,V(.45,4.253,0),-Math.PI/2);
const anchor=[];
for(const [x,z,k,yaw] of d.cover){
 if(k==='sightwall'||k==='half'){
  // All archived transforms retained, the brand-new study doesn't edit the donor GLBs.
  anchor.push({pos:[x,z],yaw,k,g:add((k==='sightwall'?panel:small).clone(true),L(x,0,z),yaw)});
 }
}
const terrain=new T.Group();
const soilC=document.createElement('canvas');soilC.width=soilC.height=512;const t=soilC.getContext('2d');t.fillStyle='#7b7767';t.fillRect(0,0,512,512);
for(let i=0;i<16000;i++){const s=seed(i*37),x=seed(i*41+1)*512,y=seed(i*67+4)*512;t.fillStyle=i%3?'rgba(190,171,144,.15)':'rgba(50,45,37,.17)';t.fillRect(x,y,1+s*12,.55+s*3);}
const tex=new T.CanvasTexture(soilC);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(27,29);tex.anisotropy=8;
const ground=mesh(scene,new T.PlaneGeometry(240,218),new T.MeshStandardMaterial({map:tex,roughness:.97}),-47,0,12);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;
const wall=mat('#6a6b60',.96),cap=mat('#887e69'),dark=mat('#4b5351',.88,.25),stripe=mat('#8f774a',.82), pavement=mat('#918778');
const ws=x=>x-origin[0],zs=z=>z-origin[1];
const rubble=['#727268','#8a7f6b','#978f76','#666657'].map(c=>mat(c,.96));
for(const [z0,z1] of [[d.yard.z0,d.yard.gates.west[0]],[d.yard.gates.west[1],d.yard.z1]]){
 for(let j=0;j<Math.ceil((z1-z0)/3.9);j++){
  const a=z0+j*3.9,b=Math.min(z1,a+3.9);if(b-a<.4)continue;
  box(terrain,wall,ws(d.yard.westWallX),1.40,zs((a+b)/2),.60,2.80,b-a-.035);
  box(terrain,cap,ws(d.yard.westWallX),2.84,zs((a+b)/2),.80,.16,b-a-.025);
  if(j%2===0){box(terrain,dark,ws(d.yard.westWallX-.23),1.52,zs(a+.32),.44,3.04,.36);box(terrain,stripe,ws(d.yard.westWallX-.475),2.42,zs(a+.32),.04,.13,.29)}
 }
}
for(const [a,b] of [[8,54],[70,100],[116,122]]){
 box(terrain,wall,ws((a+b)/2),1.6,zs(122),b-a,3.2,.64);
 box(terrain,cap,ws((a+b)/2),3.21,zs(122),b-a,.19,.81);
}
const extras=new T.Group();
for(let i=0;i<110;i++){
 const k=seed(40+i*7),x=.4+seed(i*53)*9.8-4.8,z=4+seed(i*11)*13.7;
 const o=mesh(extras,new T.IcosahedronGeometry(.021+seed(i*239)*.124,0),rubble[i%4],x,.016,z*(i%2?1:-1));o.scale.set(1+k,.38,1);
}
for(let j=0;j<15;j++)for(let i=0;i<3;i++){
 const x=-3.65-j*.54,z=(i-1)*.73+.08*seed(j*10+i);
 if(j>3&&seed(i*62+j*17)>.83)continue;
 const o=box(extras,i%2?pavement:cap,x,.027,z,.52,.054,.69);o.rotation.y=(seed(i*17+j*9)-.5)*.092;
}
// Distant terrain only; keep the insulator profile against the sky.
for(let i=0;i<22;i++){
 const z=-117+seed(i*89+10)*225;
 const o=mesh(extras,new T.IcosahedronGeometry(1,3),rubble[i%4],46+seed(i*31)*43,-6,z);
 o.scale.set(10+seed(i*33)*19,7+seed(i*61)*11,12+seed(i*73)*21);
}
for(const [z,h] of [[-36,5.2],[33,5.8],[46,4.15],[-60,4.1]]){
 const x=11.8+(z%4)*.19;
 box(terrain,dark,x,h*.51,z,1.5,h,1.47);
 box(terrain,cap,x,h+.09,z,1.97,.26,1.93);
}
for(let i=0;i<148;i++){
 const z=seed(i*87)*44-21,x=-4.3-seed(i*61)*16;
 if(Math.abs(z)<1.55)continue;
 const g=mesh(extras,new T.IcosahedronGeometry(.032+seed(i*17)*.11,0),rubble[i%4],x,.013,z);g.scale.set(1.5,.24,.9);
}
scene.add(batch(terrain),batch(extras));
scene.updateMatrixWorld(true);
const newModels=[house,crown],bbox=new T.Box3();
for(const o of newModels)bbox.union(new T.Box3().setFromObject(o,true));
const [mnx,mnz,mxx,mxz]=[bbox.min.x+origin[0],bbox.min.z+origin[1],bbox.max.x+origin[0],bbox.max.z+origin[1]];
const clearance=(x,z)=>Math.hypot(Math.max(mnx-x,0,x-mxx),Math.max(mnz-z,0,z-mxz));
const type=(k,items,radius)=>({kind:k,count:items.length,min:+Math.min(...items.map(p=>clearance(...p)-radius(p))).toFixed(3)});
const keep=d.quests.filter(q=>q[0]<122),margins=[type('pack-floors',d.packs,()=>8),type('cover-bounds',d.cover,p=>p[2]==='sightwall'?6.1:3.2),type('chests',d.chests,()=>2),type('crates',d.crates,()=>2),type('quests',keep,()=>2)];
const ray=new T.Raycaster(),fit={total:0,clear:0};
for(const [a,b] of [[d.entry,[34,30]],[[34,14],[108,16]],[[66,111],[62,122]],[[108,110],[108,122]],[[107,65],[d.yard.westWallX,66]],...d.packs.slice(1).map((p,i)=>[d.packs[i],p])]){
 const len=Math.hypot(b[0]-a[0],b[1]-a[1]),sx=(b[1]-a[1])/len,sz=(a[0]-b[0])/len;
 for(const offset of [-1.2,-.6,0,.6,1.2])for(const h of [.15,1.1,1.75,2.3,3.1]){
  ray.set(L(a[0]+offset*sx,h,a[1]+offset*sz),V((b[0]-a[0])/len,0,(b[1]-a[1])/len));ray.far=len;fit.total++;
  if(!ray.intersectObjects(newModels,true).length)fit.clear++;
 }
}
const screen=anchor.find(a=>a.k==='sightwall'&&a.pos[0]===proof.sightwall.xz[0]&&Math.abs(a.pos[1]-proof.sightwall.xz[1])<1e-4);
const low=anchor.find(a=>a.k==='half'&&Math.abs(a.pos[0]-proof.half.xz[0])<1e-4&&Math.abs(a.pos[1]-proof.half.xz[1])<1e-4);
let support=0;
for(const z of [-1.35,1.35])for(const x of [.29,.45,.60]){
 ray.set(V(x,4.63,z),V(0,-1,0));ray.far=1;
 const base=ray.intersectObject(house,true)[0]?.point.y;
 if(base>=4.24&&base<=4.31)support++;
}
const donorTest={};for(const y of [.85,1.7,3.1]){
 donorTest[y]=[screen,low].map((a)=>{
  // Sweep the long face only, with start and direction transformed by the donor.
  let hits=0;for(let i=0;i<37;i++){
   const x=a.k==='sightwall'?-4.8+i*9.6/36:-2+i*4/36;
   ray.set(a.g.localToWorld(V(x,y,2.5)),V(0,0,-1).applyQuaternion(a.g.quaternion));ray.far=5;
   if(ray.intersectObject(a.g,true).length)hits++;
  }return hits;
 });
}
const v=new URLSearchParams(location.search).get('view')??'approach';
function show(){
 const phone=innerWidth/innerHeight<.72;
 const poses={
  approach:[phone?[-15.8,3.62,12]:[-19,4.35,14],[.1,4.31,0]],
  parapet:[phone?[-9.7,7.2,-10.9]:[-12.9,8.45,-12.8],[.35,4.42,-.1]],
  ceramic:[phone?[-7.2,6.85,4.05]:[-6.4,6.96,3.60],[.18,6.88,-.03]],
 };
 const [from,to]=poses[v];cam.position.set(...from);cam.lookAt(...to);cam.fov=phone?64:52;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
 sky.position.copy(cam.position);r.setSize(innerWidth,innerHeight);r.render(scene,cam);
}
show();window.addEventListener('resize',show);
window.porcelainProof=()=>({view:v,origin,bounds:[mnx,mnz,mxx,mxz],height:bbox.max.y,margins,fit,support,donorTest,coverInstances:anchor.length,screen:screen.pos,low:low.pos,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.porcelain='ready';
