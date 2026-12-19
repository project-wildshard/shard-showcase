import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {lookPipelines,lightMaterials,addGlow} from './room-study-pipelines.mjs';
import {addMorningDepth} from './room-studies-sun.mjs';
import {buildStudyLayout} from './room-studies-layout.mjs';
import {buildStyle as urban} from './style-urban.mjs';
import {buildStyle as crafted} from './style-crafted.mjs';
import {buildStyle as lavender} from './style-lavender.mjs';
import {buildStyle as cel} from './style-cel.mjs';

const stage=document.getElementById('stage'),q=new URLSearchParams(location.search);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
stage.append(renderer.domElement);
const cam=new T.PerspectiveCamera(55,1,.038,138);
const pm=new T.PMREMGenerator(renderer),studio=new RoomEnvironment(),env=pm.fromScene(studio,.13);studio.dispose();pm.dispose();
const scenes=[];
const composite=new EffectComposer(renderer),output=new OutputPass();
let cameraPass=null,contactPass=null,glowPass=null;
const title=['Urban indigo','Warm crafted oak','Lavender daylight','Bold amber cel'];
const entries=[urban,crafted,lavender,cel];
const palettes=[
 {wood:0xe4ad79,wall:0xbaa5a6,duvet:0x314375,curtain:0x233356,sheer:0xf7ddaf,rug:0x445d78,chair:0x647650,metal:0x5c6268},
 {wood:0xf1bc87,wall:0xd7b494,duvet:0x32446d,curtain:0x1d4d55,sheer:0xffe8c4,rug:0x4d6d74,chair:0x55566b,metal:0x69594e},
 {wood:0xe5bc92,wall:0xd0c2de,duvet:0x504d97,curtain:0x3c518d,sheer:0xffe4c6,rug:0x7d76af,chair:0x68538a,metal:0x776b85},
 {wood:0xd7a46f,wall:0xd6b99d,duvet:0x213976,curtain:0x283f79,sheer:0xffe3b9,rug:0x9d8971,chair:0x4b5090,metal:0x65727f}
];
const cams={
 entrance:{p:[.035,1.51,2.06],t:[.170,.56,-2.40],f:60},
 bed:{p:[.10,1.52,1.145],t:[-1.51,.59,-.674],f:61},
 desk:{p:[-.55,1.52,.64],t:[1.70,1.12,-.53],f:53},
 window:{p:[.18,1.55,-1.72],t:[.12,1.74,-10],f:57},
 reverse:{p:[-.54,1.56,-1.67],t:[.23,1.20,1.89],f:58}
};
const rng=seed=>{let n=Math.sin(seed*127.1+19.19)*43758.5453;return n-Math.floor(n);};
function material(color,roughness=.8){return new T.MeshStandardMaterial({color,roughness});}
function make(n){
 const sc=new T.Scene(),room=new T.Group(),exterior=new T.Group();
 room.name=title[n]+' · room';exterior.name=title[n]+' · complete window exterior';sc.add(room,exterior);
 const palette={...palettes[n]};
 const box=(name,w,h,d,x,y,z,m,parent=room)=>{
  const a=new T.Mesh(new T.BoxGeometry(w,h,d),m);a.name=name;a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;
 };
 const l=entries[n](T,{room,exterior,palette,box,mat:material,rng})??{};
 // Allow the dominant morning key through the low roofline rather than
 // letting off-camera roof meshes put the bedroom in permanent shade. The
 // balcony, sash, curtain and all interior geometry still cast shadows.
 exterior.traverse(o=>{if(o.isMesh)o.castShadow=false;});
 if(n===0)exterior.position.y-=.31;
 buildStudyLayout(T,room,palette,n);
 lightMaterials(room,exterior,n);
 addMorningDepth(T,sc,room,n,l.haze??0xb9cde4,[0x2b77c5,0x3d93da,0x5088db,0x176fd8][n]);
 sc.environment=env.texture;sc.environmentIntensity=lookPipelines[n].env;
 sc.background=new T.Color(l.sky??0x85b5e8);sc.fog=new T.FogExp2(l.haze??0xb7ccdf,[.011,.010,.0117,.0075][n]);
 // Shoot a distinct sunrise through each real opening. Sideward in the
 // indigo opening, into the desk in the oak room, softer on the lilac
 // bedding, and sharply across the floorboards in cobalt.
 const key=new T.DirectionalLight([0xffbb80,0xffc98e,0xffd6b2,0xffb46e][n],[5.90,5.05,4.62,6.08][n]);
 const headings=[
  [3.45,4.95,-6.20],[-3.36,5.28,-6.66],[1.10,6.24,-6.85],[3.38,5.57,-6.14]
 ];
 key.position.fromArray(headings[n]);
 key.target.position.set(.18,.56,.50);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
 Object.assign(key.shadow.camera,{left:-4.6,right:4.6,top:4.6,bottom:-4.6,near:.25,far:23});
 key.shadow.normalBias=.0057;key.shadow.bias=-.000075;key.shadow.radius=[1.65,3.45,4.35,1.0][n];
 const hemi=new T.HemisphereLight(l.fill??0xc5d6f4,n===1?0xae834f:0x847680,[.37,.39,.40,.72][n]);
 const bounce=new T.PointLight(n===1?0xffdcad:n===2?0xe2c5ff:0xffdbba,[.36,.48,.49,.30][n],5,2);
 bounce.position.set(-.49,.72,-1.55);
 const fill=new T.PointLight(l.fill??0x9bb8fb,.21,5,2);fill.position.set(.37,1.98,-1.86);
 sc.add(key,key.target,hemi,bounce,fill);
 if(n===3)sc.add(new T.AmbientLight(0xe4eeff,.39));
 return {sc,room,exterior};
}
let index=0,view='entrance',dirty=true,last=0,drag=null,pitch=0,yaw=0;
const keys=new Set(),ahead=new T.Vector3(),side=new T.Vector3();
function choose(n){
 const previous=index;
 index=T.MathUtils.clamp(Number(n)||0,0,3);if(!Number.isInteger(index))index=0;
 if(previous===index&&cameraPass)return;
 if(!scenes[index])scenes[index]=make(index);
 const p=lookPipelines[index];
 renderer.toneMapping=p.tone;
 renderer.toneMappingExposure=p.ev;
 const sharp=index===3||index===0;
 const shadowType=sharp?T.PCFShadowMap:T.PCFSoftShadowMap;
 if(renderer.shadowMap.type!==shadowType){
  renderer.shadowMap.type=shadowType;
  for(const scene of scenes)scene?.sc.traverse(o=>{
   if(o.isLight&&o.shadow?.map){o.shadow.map.dispose();o.shadow.map=null;}
   if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])m.needsUpdate=true;
  });
 }
 if(cameraPass)composite.removePass(cameraPass);
 if(contactPass){composite.removePass(contactPass);contactPass.dispose();contactPass=null;}
 if(glowPass){composite.removePass(glowPass);glowPass.dispose();glowPass=null;}
 composite.removePass(output);
 const active=scenes[index].sc;
 cameraPass=new RenderPass(active,cam);
 composite.addPass(cameraPass);
 if(p.ao){
  contactPass=new GTAOPass(active,cam,640,410);
  contactPass.updateGtaoMaterial({radius:[.15,.25,.30,.0][index],thickness:.53,distanceFallOff:.88,samples:8});
  contactPass.updatePdMaterial({samples:10,radius:4});
  contactPass.blendIntensity=p.ao;
  composite.addPass(contactPass);
 }
 glowPass=addGlow(p);if(glowPass)composite.addPass(glowPass);
 composite.addPass(output);resize();
 renderer.shadowMap.needsUpdate=true;dirty=true;
 for(const el of document.querySelectorAll('[data-style]'))el.setAttribute('aria-pressed',String(Number(el.dataset.style)===index));
}
function spot(name){
 const s=cams[name]??cams.entrance;view=Object.hasOwn(cams,name)?name:'entrance';
 cam.position.fromArray(s.p);cam.fov=s.f;cam.lookAt(new T.Vector3(...s.t));cam.updateProjectionMatrix();
 const look=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=look.y;pitch=look.x;dirty=true;
 for(const el of document.querySelectorAll('[data-camera]'))el.setAttribute('aria-pressed',String(el.dataset.camera===view));
}
let frame=0;
function resize(){renderer.setSize(stage.clientWidth,stage.clientHeight,false);cam.aspect=stage.clientWidth/Math.max(1,stage.clientHeight);cam.updateProjectionMatrix();composite.setSize(stage.clientWidth,stage.clientHeight);contactPass?.setSize(Math.min(800,stage.clientWidth),Math.min(550,stage.clientHeight));glowPass?.setSize(Math.min(840,stage.clientWidth),Math.min(580,stage.clientHeight));dirty=true;}
new ResizeObserver(resize).observe(stage);
const mono=document.querySelector('[data-mono]');
function setMono(on){stage.classList.toggle('monochrome',on);mono.setAttribute('aria-pressed',String(on));}
mono.onclick=()=>setMono(mono.getAttribute('aria-pressed')!=='true');setMono(q.has('mono'));
document.querySelectorAll('[data-style]').forEach(x=>x.onclick=()=>choose(Number(x.dataset.style)));
document.querySelectorAll('[data-camera]').forEach(x=>x.onclick=()=>spot(x.dataset.camera));
document.querySelectorAll('[data-step]').forEach(x=>x.onclick=()=>translateCamera(0,.30*Number(x.dataset.step)));
window.addEventListener('keydown',e=>{if(/^Key[WASD]$/.test(e.code)){keys.add(e.code);e.preventDefault();}});
window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
stage.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);});
stage.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.0045;pitch=T.MathUtils.clamp(pitch-(e.clientY-drag[1])*.0045,-.99,.82);drag=[e.clientX,e.clientY];cam.rotation.set(pitch,yaw,0,'YXZ');dirty=true;});
stage.addEventListener('pointerup',()=>drag=null);stage.addEventListener('pointercancel',()=>drag=null);
function translateCamera(forward,lateral){
 ahead.set(-Math.sin(yaw),0,-Math.cos(yaw));side.set(Math.cos(yaw),0,-Math.sin(yaw));
 cam.position.addScaledVector(ahead,forward).addScaledVector(side,lateral);
 cam.position.x=T.MathUtils.clamp(cam.position.x,-1.97,1.97);
 cam.position.z=T.MathUtils.clamp(cam.position.z,-2.08,2.09);
 dirty=true;
}
function tick(t){
 const dt=Math.min(.08,(t-last)/1000||0);last=t;
 if(keys.size)translateCamera((+keys.has('KeyW')-keys.has('KeyS'))*1.1*dt,(+keys.has('KeyD')-keys.has('KeyA'))*dt);
 if(dirty){composite.render();dirty=false;frame++;}
 requestAnimationFrame(tick);
}
window.watcherRooms={choose,spot,state:()=>({index,view,title:title[index],pipeline:lookPipelines[index].name,frame,roomMeshes:scenes[index].room.getObjectsByProperty('isMesh',true).length,exteriorMeshes:scenes[index].exterior.getObjectsByProperty('isMesh',true).length,camera:cam.position.toArray(),heading:cam.quaternion.toArray()})};
if(q.has('qa'))window.watcherRooms.depthProbe=()=>{
 const {room,exterior}=scenes[index];cam.updateMatrixWorld();
 const rail=room.getObjectByName('Balcony powder-coated horizontal rail').getWorldPosition(new T.Vector3());
 const bounds=new T.Box3().setFromObject(exterior);
 // Capture two fixed world-space depths in the rendered room and neighborhood.
 // The middle and far depth tracks are sampled inside the modeled extent.
 const points=[rail,new T.Vector3(0,1.26,T.MathUtils.lerp(bounds.max.z,bounds.min.z,.19)),new T.Vector3(0,1.26,T.MathUtils.lerp(bounds.max.z,bounds.min.z,.63))];
 return points.map(p=>({world:p.toArray(),screen:p.clone().project(cam).toArray()}));
};
if(q.has('clean'))document.body.classList.add('clean');
choose(Number(q.get('style')??1)-1);spot(q.get('view')??'entrance');resize();requestAnimationFrame(tick);
