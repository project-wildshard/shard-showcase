import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {buildRoom} from './room.mjs';
import {buildBed} from './bed.mjs';
import {buildStudy} from './study.mjs';
import {buildDressing} from './dressing.mjs';
import {buildCurtains} from './curtains.mjs';
import {buildExterior} from './exterior.mjs';
import {finishRoom} from './atmosphere.mjs';
import {buildAnimeLook} from './anime-look.mjs';
import {createOpening} from './opening.mjs';
import {buildStudyLayout} from './room-studies-layout.mjs';
import {buildStyle as buildCrafted} from './style-crafted.mjs';
import {addMorningDepth} from './room-studies-sun.mjs';

const options=new URLSearchParams(location.search);
const commute=options.has('commute')||document.body.dataset.entry==='commute';
const commuteTouch=commute&&matchMedia('(pointer: coarse)').matches;
const view=document.getElementById('view'),message=document.getElementById('status');
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,commuteTouch?1:1.6));renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.20;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
view.append(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.035,commute?145:90);
const composer=new EffectComposer(renderer),renderPass=new RenderPass(scene,camera);
composer.addPass(renderPass);
const ambientOcclusion=new GTAOPass(scene,camera,980,640);
ambientOcclusion.updateGtaoMaterial({radius:.27,thickness:.70,distanceFallOff:.89,samples:8});
ambientOcclusion.updatePdMaterial({samples:12,radius:5});
ambientOcclusion.blendIntensity=.77;
if(!commuteTouch)composer.addPass(ambientOcclusion);composer.addPass(new OutputPass());
scene.background=new T.Color(0xbfd6e9);
scene.fog=new T.FogExp2(0xc9dbe1,.022);
const pm=new T.PMREMGenerator(renderer),image=new RoomEnvironment(),env=pm.fromScene(image,.08);scene.environment=env.texture;scene.environmentIntensity=.27;image.dispose();pm.dispose();
let room,book,ceilingShell,curtains,exterior,morning;
if(commute){
 room=new T.Group();exterior=new T.Group();morning=new T.Group();
 const palette={wood:0xf1bc87,wall:0xd7b494,duvet:0x32446d,curtain:0x1d4d55,sheer:0xffe8c4,rug:0x4d6d74,chair:0x55566b,metal:0x69594e};
 const mat=(color,roughness=.8)=>new T.MeshStandardMaterial({color,roughness});
 const rng=seed=>{let n=Math.sin(seed*127.1+19.19)*43758.5453;return n-Math.floor(n);};
 const box=(name,w,h,d,x,y,z,m,parent=room)=>{
  const a=new T.Mesh(new T.BoxGeometry(w,h,d),m);a.name=name;a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;
 };
 const style=buildCrafted(T,{room,exterior,palette,box,mat,rng});
 exterior.traverse(o=>{if(o.isMesh)o.castShadow=false;});
 buildStudyLayout(T,room,palette,1);
 addMorningDepth(T,morning,room,1,style.haze,0x3d93da);
 book=room.getObjectByName('Watcher | The unmarked book');
 ceilingShell=room.getObjectByName('Ceiling structure').material;
 curtains=new T.Group();scene.add(room,exterior,morning);
}else{
 ({room,book,ceilingShell}=buildRoom());scene.add(room);
 buildBed(T,room,{rug:true});
 const study=buildStudy(T);study.rotation.y=-Math.PI/2;study.position.z=-1.81;room.add(study);
 study.getObjectByName('School daypack | twill & webbing')?.removeFromParent();
 const dressing=buildDressing(T);room.add(dressing);
 const shelf=dressing.getObjectByName('Low ash-veneer three-bay bookcase');
 if(shelf){shelf.position.z=1.17;shelf.scale.x=.72;}
 const coat=dressing.getObjectByName('Wall peg and hung navy school jacket');
 if(coat)coat.position.z=.38;
 const bag=dressing.getObjectByName('Sewn navy school backpack');
 if(bag){bag.position.x=-.52;bag.position.z=-1.74;bag.rotation.y=.23;}
 curtains=buildCurtains(T);curtains.position.z+=.121;room.add(curtains);
 finishRoom(room);
 exterior=buildExterior(T);scene.add(exterior);
}
const anime=buildAnimeLook(scene,room,exterior);
const sun=new T.DirectionalLight(0xffc58e,4.5);
sun.position.set(-4.77,2.50,-6.12);sun.target.position.set(-.64,.15,.23);
sun.castShadow=true;sun.shadow.mapSize.set(commuteTouch?1024:2048,commuteTouch?1024:2048);
Object.assign(sun.shadow.camera,{left:-4.55,right:4.55,top:4.55,bottom:-4.55,near:.6,far:22});
sun.shadow.bias=-.00012;sun.shadow.normalBias=.018;sun.shadow.radius=3.15;scene.add(sun,sun.target);
const sky=new T.HemisphereLight(0xb4cdeb,0x795a4b,.37);scene.add(sky);
const broad=new T.PointLight(0xc3ddff,5.8,7,2);broad.position.set(.31,1.29,-2.04);scene.add(broad);
const bounce=new T.PointLight(0xffd4af,2.3,6,2);bounce.position.set(-1.02,.88,.49);scene.add(bounce);
const curtainBounce=new T.SpotLight(0xf9dab6,0,4.2,.83,.96,2);
curtainBounce.position.set(1.10,1.76,-2.105);curtainBounce.target.position.set(-.63,.31,-.38);scene.add(curtainBounce,curtainBounce.target);
const dayShade=new T.DirectionalLight(0xd3e2f7,.29);dayShade.position.set(-1.3,2.1,1.7);scene.add(dayShade);
const readingLight=new T.PointLight(0xffc27c,0,4,2);readingLight.position.set(1.90,1.07,-.23);scene.add(readingLight);
const nightTone=new T.PointLight(0x6986c9,0,7,2);nightTone.position.set(.11,1.87,-1.91);scene.add(nightTone);
const modes={
 door:{p:[-.19,1.39,2.025],t:[.205,1.11,-1.63],f:57,night:false},
 window:{p:[-.04,1.46,-.70],t:[.37,1.62,-4],f:49},
 book:{p:[.80,1.29,-.11],t:[1.689,.786,-.58],f:33},
 night:{p:[-.19,1.39,2.025],t:[.205,1.11,-1.63],f:57,night:true},
 reverse:{p:[.18,1.49,-1.48],t:[-.32,1.22,1.66],f:59}
};
let dirty=true,night=false,walking=false,current='door',yaw=0,pitch=0,read=false,last=0,frame=0,drag=null;
const keys=new Set(),axis=new T.Vector3(),ahead=new T.Vector3(),right=new T.Vector3();
const playMode=commute||options.has('play')||document.body.dataset.entry==='play';
document.getElementById('start-opening').onclick=()=>{options.set('commute','');location.search=options.toString();};
if(options.has('clean'))document.body.classList.add('clean');
function resize(){renderer.setSize(view.clientWidth,view.clientHeight,false);composer.setSize(view.clientWidth,view.clientHeight);ambientOcclusion.setSize(Math.min(1040,view.clientWidth),Math.min(680,view.clientHeight));camera.aspect=view.clientWidth/Math.max(1,view.clientHeight);camera.updateProjectionMatrix();dirty=true;}
new ResizeObserver(resize).observe(view);resize();
function updateTime(v){
 night=v;anime.setNight(v);
 const styled=anime.isAnime;
 sun.color.set(styled?0xffba7f:0xffcb9b);
 sky.color.set(styled?0xadc0ff:0xb4cdeb);sky.groundColor.set(styled?0x796987:0x795a4b);
 broad.color.set(styled?0xa4baff:0xc3ddff);
 dayShade.color.set(styled?0x9aabff:0xd3e2f7);
 sun.shadow.radius=styled?2.22:3.15;
 scene.fog.density=styled?.012:.022;
 curtains.userData.setVoileSun?.(sun.position.clone().sub(sun.target.position),v?0:(styled?1:.62));
 curtainBounce.intensity=v?0:(styled?2.2:1.5);
 sun.intensity=v?0:(styled?4.35:4.5);sky.intensity=v?.074:(styled?.45:.31);broad.intensity=v?.10:(styled?1.32:1.80);
 bounce.intensity=v?.16:.91;dayShade.intensity=v?.016:.089;nightTone.intensity=v?2.75:0;
 readingLight.intensity=v?4.0:0;ceilingShell.emissiveIntensity=v?.18:0;
 scene.environmentIntensity=v?.077:.24;scene.background.set(v?0x313d58:0xbfd6e9);scene.fog.color.set(v?0x465572:0xceddea);
 renderer.toneMappingExposure=v?1.22:(styled?1.17:1.20);renderer.shadowMap.needsUpdate=true;dirty=true;
}
function status(text){
 message.hidden=false;message.textContent=text;
 clearTimeout(window.watcherStatusTimeout);
 window.watcherStatusTimeout=setTimeout(()=>message.hidden=true,2700);
}
function setShot(n){
 const a=modes[n];if(!a)throw RangeError(n);
 walking=false;current=n;document.body.classList.remove('walking');keys.clear();
 camera.position.fromArray(a.p);camera.fov=a.f;camera.lookAt(new T.Vector3(...a.t));camera.updateProjectionMatrix();
 // Only explicit day and night views change the time. Detail cameras keep it.
 if(typeof a.night==='boolean')updateTime(a.night);
 for(const b of document.querySelectorAll('[data-shot]'))b.setAttribute('aria-pressed',String(b.dataset.shot===n));
 dirty=true;
}
document.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>setShot(b.dataset.shot));
function walk(){
 walking=true;document.body.classList.add('walking');keys.clear();camera.position.z=Math.min(1.86,camera.position.z);camera.getWorldDirection(axis);
 yaw=Math.atan2(-axis.x,-axis.z);pitch=Math.asin(axis.y);camera.fov=56;camera.updateProjectionMatrix();
 // Camera presets inside furniture are presentation-only: start walking from the doorway.
 if(current==='book'||current==='window'||current==='reverse'){camera.position.fromArray(modes.door.p);camera.position.z=1.86;yaw=0;pitch=0;}
 status('Drag to look. Use WASD or arrow keys to walk.');
 dirty=true;
}
document.getElementById('walk').onclick=walk;
const styleButton=document.getElementById('style');
function setStyle(value){anime.setAnime(value);styleButton.setAttribute('aria-pressed',String(value));styleButton.textContent=value?'Anime shading':'Natural shading';updateTime(night);}
styleButton.onclick=()=>setStyle(!anime.isAnime);
const solids=[
 {id:'bed',x0:-1.80,x1:-.65,z0:-1.97,z1:.47},
 {id:'desk',x0:1.49,x1:2.16,z0:-1.49,z1:.13},
 {id:'chair',x0:.88,x1:1.49,z0:-.99,z1:-.43},
 {id:'shelving',x0:1.66,x1:2.12,z0:.55,z1:1.78}];
const R=.19;
function isOpen(x,z){
 return x>-2.07+R&&x<2.07-R&&z>-2.12+R&&z<2.08-R&&!solids.some(o=>x>o.x0-R&&x<o.x1+R&&z>o.z0-R&&z<o.z1+R);
}
function step(dx,dz){
 const p=camera.position;
 if(isOpen(p.x+dx,p.z))p.x+=dx;
 if(isOpen(p.x,p.z+dz))p.z+=dz;
 dirty=true;
}
function surveyLook(heading,elevation){walking=true;yaw=heading;pitch=elevation;dirty=true;}
function readBook(){
 if(walking&&Math.hypot(camera.position.x-1.68,camera.position.z+.59)>1.16){status('Move closer to the desk.');return false;}
 setShot('book');read=true;
 status('A plain cover. No title. Only the circle pressed into the cloth.');
 return true;
}
document.getElementById('read-control').onclick=readBook;
for(const b of document.querySelectorAll('[data-move]')){
 const code=b.dataset.move;
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(code);});
 for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>keys.delete(code));
}
const moveKeys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
window.addEventListener('keydown',e=>{
 if(playMode)return;
 if(moveKeys.has(e.code)){e.preventDefault();if(!walking)walk();keys.add(e.code);}
 if(e.code==='KeyE'&&!e.repeat)readBook();
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>keys.clear());
view.addEventListener('pointerdown',e=>{if(playMode)return;drag={x:e.clientX,y:e.clientY,start:[e.clientX,e.clientY]};view.setPointerCapture(e.pointerId);});
view.addEventListener('pointermove',e=>{
 if(!drag||!walking)return;
 yaw-=(e.clientX-drag.x)*.0030;pitch=T.MathUtils.clamp(pitch-(e.clientY-drag.y)*.0029,-1.05,1.0);
 drag.x=e.clientX;drag.y=e.clientY;dirty=true;
});
view.addEventListener('pointercancel',()=>drag=null);
view.addEventListener('pointerup',e=>{
 if(drag&&Math.hypot(e.clientX-drag.start[0],e.clientY-drag.start[1])<6){
  const cast=new T.Raycaster();cast.setFromCamera(new T.Vector2(e.clientX/view.clientWidth*2-1,1-e.clientY/view.clientHeight*2),camera);
  if(cast.intersectObject(book,true).length)readBook();
 }
 drag=null;
});
let opening=null;
function tick(t){
 const elapsed=Math.max(0,(t-last)/1000),dt=Math.min(.050,elapsed);last=t;
 if(opening)opening.tick(commute?Math.min(.25,elapsed):dt);
 if(!opening&&walking){
  const ax=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
  const az=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
  if(ax||az){
   const stride=1.47*dt/(ax&&az?Math.SQRT2:1);ahead.set(-Math.sin(yaw),0,-Math.cos(yaw));
   right.set(Math.cos(yaw),0,-Math.sin(yaw));step((ax*right.x+az*ahead.x)*stride,(ax*right.z+az*ahead.z)*stride);
  }
  camera.rotation.set(pitch,yaw,0,'YXZ');
 }
 if(dirty){if(opening)renderer.shadowMap.needsUpdate=true;composer.render();dirty=false;frame++;}
 requestAnimationFrame(tick);
}
setStyle(!commute&&!options.has('natural'));
setShot(Object.hasOwn(modes,options.get('shot'))?options.get('shot'):'door');
if(commute){
 sun.position.set(-3.36,5.28,-6.66);sun.target.position.set(.18,.56,.50);sun.color.set(0xffc98e);sun.intensity=5.05;
 sky.intensity=.49;sky.color.set(0xffe0b8);sky.groundColor.set(0xae834f);scene.fog.density=.010;
 broad.intensity=.28;bounce.intensity=.57;curtainBounce.intensity=0;ambientOcclusion.blendIntensity=.78;
 const oldSky=scene.getObjectByName('Procedural day-to-night anime sky');if(oldSky){oldSky.visible=false;oldSky.scale.setScalar(1.4);}
}
if(playMode){
 const manual=options.has('manual');
 opening=createOpening({scene,camera,room,exterior,book,view,manual,commute,render:()=>dirty=true,coverSun:(outside)=>{
  if(outside&&commute){
   if(morning)morning.visible=false;
   const oldSky=scene.getObjectByName('Procedural day-to-night anime sky');if(oldSky)oldSky.visible=true;
   sun.position.set(-38,24,-13);sun.target.position.set(-14,0,-16);
   sun.color.set(0xffd3a0);sun.intensity=3.75;sky.color.set(0xc6ddef);sky.intensity=.71;
   broad.intensity=0;bounce.intensity=0;curtainBounce.intensity=0;
   Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:88});sun.shadow.camera.updateProjectionMatrix();
   scene.fog.color.set(0xb1c7d5);scene.fog.density=.009;scene.background.set(0x95bcda);scene.environmentIntensity=.26;
  }else if(outside){sun.position.set(-11,15,-22);sun.target.position.set(0,0,-12);Object.assign(sun.shadow.camera,{left:-17,right:17,top:19,bottom:-19,near:1,far:62});sun.shadow.camera.updateProjectionMatrix();scene.fog.density=.013;scene.environmentIntensity=.29;sky.intensity=.85;scene.background.set(0x8bb7e1);}
  renderer.shadowMap.needsUpdate=true;dirty=true;
 }});
 if(!options.has('actorControl'))anime.addActor(opening.actor);
 opening.actor.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 window.watcherOpening=opening;
}
requestAnimationFrame(tick);
window.watcher={setShot,walk,readBook,step,isOpen,updateTime,setStyle,surveyLook,snapshot:()=>({current,night,walking,read,frame,anime:anime.isAnime,shadedMaterials:anime.count,camera:camera.position.toArray(),objects:room.getObjectsByProperty('isMesh',true).length,exterior:exterior.getObjectsByProperty('isMesh',true).length,book:book.userData.assetId})};
document.body.dataset.ready='true';
