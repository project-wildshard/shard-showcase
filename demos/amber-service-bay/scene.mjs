import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {batch,box,mat,mesh,rod,seed,extrude,awning,placard} from './kit.mjs';
const view=new URLSearchParams(location.search).get('view')??'arrival';
const night=view!=='arrival';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(49,1,.05,105);
sc.background=new T.Color(night?'#263644':'#a6babb');
sc.fog=new T.FogExp2(night?'#334653':'#a6babb',night?.038:.019);
const r=new T.WebGLRenderer({antialias:true});document.body.append(r.domElement);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=night?1.30:1.1;
sc.add(new T.HemisphereLight(night?'#779cb7':'#dfeef1',night?'#463d32':'#85715c',night?1.28:1.62));
const sun=new T.DirectionalLight(night?'#91bddd':'#ffdaad',night?1.19:3.2);
sun.position.set(-13,13,5);sun.target.position.set(-1,0,0);sc.add(sun,sun.target);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-16,right:16,top:15,bottom:-13,near:.3,far:65});sun.shadow.normalBias=.019;sun.shadow.mapSize.set(2048,2048);
const t=(...a)=>new T.Vector3(...a);
const f=new GLTFLoader(), base='../../public/assets/wildshard-art/';
async function load(name){
 const o=(await f.loadAsync(base+name+'.glb')).scene;
 o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;m.material=m.material.clone();m.material.side=T.DoubleSide}});
 sc.add(o);return o;
}
function grain(){
 const c=document.createElement('canvas');c.width=c.height=512;const a=c.getContext('2d');
 a.fillStyle='#a1a19a';a.fillRect(0,0,512,512);
 for(let i=0;i<16800;i++){
  const p=seed(i+122),v=42+Math.floor(seed(i+9121)*170);
  a.fillStyle='rgba('+v+','+(v+5)+','+(v+2)+','+(.08+p*.41)+')';
  a.fillRect(seed(i+2171)*512,seed(i+5112)*512,.48+p*1.6,.52+p*1.7);
 }
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(7,7);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace;return tex;
}
const apron=mat('#82877a',.93);apron.map=grain();
const slab=box(sc,apron,-1,-.128,0,49,.25,49);slab.receiveShadow=true;
const g=new T.Group();
const curb=['#56625e','#6b7770','#737363','#5d665c'].map(c=>mat(c,.91));
const soil=mat('#444840',.95), stripe=mat('#988556',.80),white=mat('#b7ab8c',.81);
const iron=mat('#3b4745',.64,.51), amber=mat('#94704a',.68,.35),tar=mat('#414a47',.88);
for(let j=0;j<18;j++){
 let z=j*1.10-7.0;
 box(g,curb[j%4],3.51,.08,z,.44,.175,1.075);
 box(g,stripe,-7.07,.004,z,.068,.010,.72);
 if(j%2===0)box(g,white,2.345,.005,z,.055,.010,.80);
}
for(const z of [3.92,4.4])for(const [x,w] of [[-4.86,3.88],[-1.62,1.05],[1.88,.50]])box(g,stripe,x,.006,z,w,.011,.036);
for(let i=0;i<8;i++)box(g,white,.75,.007,2.60+i*.24,.66-.045*i,.011,.032);
for(let i=0;i<24;i++){
 const x=seed(i+308)*13-8,z=seed(i+700)*10+1.93;
 if(x>.05&&x<1.49)continue;
 box(g,tar,x,.003,z,.29+seed(i+249)*1.49,.011,.009).rotation.y=seed(i+132)*6;
}
for(const x of [-7.95,3.93])for(let i=0;i<11;i++){
 const z=-8+i*1.12;
 box(g,soil,x,.028,z,.58,.069,1.2);
 for(let k=0;k<13;k++){
  const dx=(seed(i*31+k+145)-.5)*.64, dz=(seed(i*21+k+159)-.5)*1.02;
  const h=.07+.46*seed(i*44+k+237);
  rod(g,curb[(i+k)%4],[x+dx,.059,z+dz],[x+dx*1.6,.06+h,z+dz+.05],.007,.019,5);
 }
}
for(const j of [0,1,2]){
 const x=-6.7-j*2.2,z=-3.5-j*.54;
 box(g,iron,x,.115,z,1.36,.23,.69);
 for(let k=0;k<6;k++)box(g,tar,x-.52+k*.207,.235,z,.071,.037,.60);
}
for(const x of [-7.1,3.47,5.2])for(const z of [-3.6,1.71]){
 box(g,iron,x,.085,z,.26,.17,.26);
 rod(g,amber,[x,.16,z],[x,.76,z],.050,.062,10);
 rod(g,iron,[x,.713,z],[x,.804,z],.064,.064,10);
}
for(let i=0;i<24;i++){
 const x=-22+i*1.85,z=-15-seed(i+485)*8,h=2+4*seed(i+914);
 rod(g,soil,[x,0,z],[x,h,z],.07,.11,6);
 for(let k=0;k<3;k++)
  mesh(g,new T.ConeGeometry((.28-k*.056)*h,h*.54,9),curb[(i+k)%4],x,h*(.45+k*.20),z).rotation.y=seed(i+k+70)*7;
}
const skyline=['#627a76','#617571','#687a77'].map(c=>mat(c,.95));
for(let i=0;i<6;i++){
 const o=mesh(g,new T.DodecahedronGeometry(1,1),skyline[i%3],-46+i*18,-3.9,-36-seed(i+319)*9);
 o.scale.set(16,6+seed(i+483)*4.7,13);o.rotation.y=seed(i+59)*6;
}
const amberPins=mat('#a59a6a',.63,.25);
for(const z of [-.23,1.03,2.54,3.55,4.92,5.49]){
 box(g,amberPins,2.133,.004,z,.117,.010,.061);
 box(g,amberPins,-6.25,.004,z,.117,.010,.061);
}
const dressing=batch(g);sc.add(dressing);
const archive=await (await fetch('../../project/layouts/e5b-keycard-shed-walk.json')).json();
const [hut,desk,card,c1,c2,fence]=await Promise.all(['e5b-keycard-shed-open','wsc-kit-006-foreman-desk','wsc-kit-006-vault-keycard',
 'wsc-prop-058-shipping-container','wsc-prop-058-shipping-container','wsc-module-023-corrugated-yard-fence'].map(load));
desk.position.fromArray(archive.geometry.desk_gltf_translation_m);card.position.fromArray(archive.geometry.card_gltf_translation_m);
c1.position.set(5.71,0,-2.3);c1.rotation.y=.085;c2.position.set(-6.5,0,-5.66);c2.rotation.y=Math.PI*.5;
fence.position.set(0,0,-4.73);
const shelter=awning(),sign=placard();shelter.position.set(-4.17,0,1.20);sign.position.set(-2.40,1.43,2.366);
sc.add(shelter,sign);
const m=new T.MeshStandardMaterial({color:night?'#deb587':'#d4b488',emissive:'#e5a34b',emissiveIntensity:night?3.15:.26,roughness:.5});
const lamps=new T.Group();
box(lamps,iron,-4.10,2.493,1.35,.68,.13,.22);
box(lamps,m,-4.10,2.421,1.35,.53,.022,.12);
box(lamps,iron,.73,2.55,1.40,.55,.17,.20);
box(lamps,m,.73,2.46,1.414,.35,.036,.11);
sc.add(lamps);
if(night){
 for(const [x,y,z,intensity,reach] of [[-4.12,2.34,1.32,22,7],[.74,2.37,1.55,15,6],[-.3,1.78,-.33,6.9,4]]){
  const l=new T.PointLight('#ffc78f',intensity,reach,2);l.position.set(x,y,z);sc.add(l);
 }
}
const surfaceBits=new T.Group();sc.add(surfaceBits);
const wet=mat(night?'#343e45':'#5e6d68',.25,.22);
for(let i=0;i<13;i++){
 const o=mesh(surfaceBits,new T.CircleGeometry(1,22),wet,-6.05+seed(i+234)*3.5,.0038,2.94+seed(i+694)*4);
 o.scale.set(.10+.49*seed(i+84),.13+.14*seed(i+583),1);o.rotation.set(-Math.PI/2,0,seed(i+1211)*6);
}
const gritMetal=mat('#2f3838',.79,.49);
for(let i=0;i<14;i++){
 const x=-5.88+i*.24;
 box(surfaceBits,gritMetal,x,.003,2.94,.035,.014,.171).receiveShadow=true;
}
sc.updateMatrixWorld(true);
const shots={
 arrival:[[5.7,3.19,9.85],[-1.60,1.25,.95],[2.25,3.54,12.47],[-1.64,1.25,1.09]],
 rain:[[-7.5,2.56,7.20],[-2.95,1.52,1.38],[-5.18,2.79,7.66],[-3.28,1.47,1.65]],
 desk:[[.72,1.87,1.20],[-.57,1.13,-.42],[.702,1.73,1.11],[-.45,1.27,-.39]]
};
function draw(){
 const w=innerWidth,h=innerHeight,i=h>w?2:0, s=shots[view]??shots.arrival;
 cam.aspect=w/h;cam.fov=h>w?57:49;cam.position.set(...s[i]);cam.lookAt(...s[i+1]);cam.updateProjectionMatrix();r.setSize(w,h,false);r.render(sc,cam);
}
window.addEventListener('resize',draw);draw();
const items=(...os)=>{const a=[];for(const o of os)o.traverse(m=>{if(m.isMesh)a.push(m)});return a};
const ray=(o,d,far,list)=>new T.Raycaster(o,d,0,far).intersectObjects(list,false)[0];
const round=n=>+n.toFixed(6);
window.bayProof=()=>{
 const newArt=items(shelter,sign,dressing,lamps,c1,c2,fence,surfaceBits);
 const original=items(hut,desk,card);
 const cardParts=new Set(items(card)), hits=[];
 let lane=0,clear=0,grounded=0,sight=0,seen=0;
 for(let i=0;i<69;i++)for(let j=0;j<11;j++){
  const z=1.40+i*.084,x=.285+j*.094;
  const a=ray(t(x,1.99,z),t(0,-1,0),1.963,newArt);
  const surface=ray(t(x,2.1,z),t(0,-1,0),2.2,[slab,...items(hut)]);
  lane++;if(!a)clear++;if(surface&&surface.point.y>=-.004&&surface.point.y<.232)grounded++;
 }
 const aim=card.position.clone().add(t(0,.008,0));
 for(const q of archive.cases.filter(k=>k.useOpen&&k.cardVisible)){
  const [x,y,z]=q.atDesk,o=t(x,y+1.59,z),d=aim.clone().sub(o),len=d.length();
  const hit=ray(o,d.normalize(),len+.03,[...original,...newArt]);
  sight++;if(cardParts.has(hit?.object))seen++;hits.push([hit?.object.name,hit?round(hit.distance):null]);
 }
 return {view,hits,desk:desk.position.toArray(),card:card.position.toArray(),lane,clear,grounded,sight,seen,
  awningSize:new T.Box3().setFromObject(shelter,true).getSize(t()).toArray().map(round),
  signSize:new T.Box3().setFromObject(sign,true).getSize(t()).toArray().map(round),
  draws:r.info.render.calls,triangles:r.info.render.triangles};
}
document.documentElement.dataset.ready='true';
