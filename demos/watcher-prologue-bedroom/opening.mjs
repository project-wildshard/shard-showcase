import * as T from 'three';
import {buildProtagonist} from './protagonist.mjs';
import {WAKE_DURATION,sampleWake,poseAvatar} from './opening-motion.mjs';
import {buildSchoolRoute} from './school-route.mjs';
import {buildBicycle} from './bicycle.mjs';

const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp;
const insideBlocks=[
 {x0:-1.81,x1:-.653,z0:-1.96,z1:.50},
 {x0:1.49,x1:2.15,z0:-1.49,z1:.13},
 {x0:.88,x1:1.49,z0:-.99,z1:-.43},
 {x0:1.66,x1:2.10,z0:.55,z1:1.78}
];
const objects=[
 {id:'bag',x:-.50,z:-1.72,reach:.96,label:'Inspect school bag',title:'School bag',text:'Pencils, train pass, and yesterday’s quiz. Still folded exactly where he hid it.'},
 {id:'notebook',x:1.20,z:-.24,reach:.94,label:'Read the notebook',title:'Math workbook',text:'Three questions left blank. A tiny map of the shortcut to school fills the margin.'},
 {id:'photo',x:-.86,z:-.83,reach:.93,label:'Look at the photo',title:'Photo from last summer',text:'The hill behind the house, and a sky so blue it barely looks real.'},
 {id:'uniform',x:1.889,z:.53,reach:.98,label:'Inspect uniform',title:'School uniform',text:'The cuff is coming loose again. There’s a spare button in the pocket.'},
 {id:'trophy',x:1.67,z:1.27,reach:.90,label:'Look at the trophy',title:'Club trophy',text:'Third place. He still keeps it where the afternoon light hits it.'},
 {id:'door',x:-.08,z:1.91,reach:1.03,label:'Leave for school',title:'Front door'}
];
const keyDirs={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};
const initYaw=Math.PI;
const damp=(a,b,r,dt)=>lerp(a,b,1-Math.exp(-r*dt));
function angleDamp(a,b,r,dt){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*(1-Math.exp(-r*dt));}

export function createOpening({scene,camera,room,exterior,book,coverSun,view,render,manual=false,commute=false}){
 const actor=buildProtagonist(T),route=buildSchoolRoute(T,commute),bike=buildBicycle(T);
 scene.add(actor.root,route.root);route.root.add(bike.root);
 actor.root.name='Visible protagonist';route.root.visible=false;book.visible=false;
 const ui=document.querySelector('#game-hud'),prompt=document.querySelector('#interact-zone'),promptLabel=document.querySelector('#interact-label');
 const objective=document.querySelector('#game-objective'),place=document.querySelector('#game-place'),note=document.querySelector('#game-note'),noteTitle=document.querySelector('#note-title'),noteText=document.querySelector('#note-text'),hint=document.querySelector('#game-hint');
 document.body.classList.add('game-on');ui.hidden=false;
 const entrance=route.entrance??{x:0,z:2,y:0},bikeSpot=route.bike??{x:1.2,z:1.2,y:0},school=route.school??{x:0,z:-27,y:0};
 const B=route.bounds??{minX:-5,maxX:5,minZ:-30,maxZ:4};
 bike.root.position.set(bikeSpot.x,bikeSpot.y??0,bikeSpot.z);bike.root.rotation.y=Math.PI;bike.root.rotation.z=.078;
 const outObjects=[
  {id:'bike',x:bikeSpot.x,z:bikeSpot.z,reach:1.31,label:'Ride the bicycle'},
  {id:'school',x:school.x,z:school.z,reach:2.5,label:'Arrive at school'}
 ];
 const state={area:'room',phase:'wake',waypoint:0,time:0,walkTime:0,bodyYaw:initYaw,camYaw:initYaw,pitch:0,inspect:null,inspectTime:0,rides:false,mountTime:0,bikeRiderOffset:0,reached:false,seen:new Set(),interaction:null,paused:false};
 const keys=new Set(),from=new T.Vector3(),look=new T.Vector3(),desired=new T.Vector3(),ray=new T.Vector3();let drag=null,lastPointer=0,first=true;
 const p=new T.Vector3();
 function drawNote(info){
  note.hidden=!info;if(!info)return;
  noteTitle.textContent=info.title;noteText.textContent=info.text;note.dataset.item=info.id;
 }
 function curObjective(){
  if(state.phase==='wake')return 'Get up';
  if(state.reached)return 'Made it to school';
  if(state.area==='room')return 'Get to school';
  return state.rides?'Ride to school':'Get to school · Walk or take the bicycle';
 }
 function actionTarget(id){
  return [...objects,...outObjects].find(o=>o.id===id);
 }
 function pick(){
  if(state.phase==='wake'||state.reached)return null;
  if(state.inspect)return {id:'close',label:'Close'};
  const pool=state.area==='room'?objects:outObjects;
  let best=null,near=Infinity;
  for(const o of pool){
   if(o.id==='bike'&&state.rides)continue;
   const d=Math.hypot(o.x-p.x,o.z-p.z);
   if(d<o.reach&&d<near){near=d;best=o;}
  }
  if(state.rides&&best?.id!=='school')return {id:'dismount',label:'Get off bicycle'};
  return best;
 }
 function uiSync(){
  objective.textContent=curObjective();
  place.textContent=state.area==='room'?'HOME':state.reached?'SCHOOL GATE':'NEIGHBORHOOD';
  if(commute&&state.area==='route'&&!state.reached){
   const next=route.waypoints[state.waypoint];
   hint.textContent=next[2]+' · '+Math.round(Math.hypot(p.x-next[0],p.z-next[1]))+' m';
  }else hint.textContent=state.phase==='wake'?'Monday morning':state.rides?'WASD · Ride':'WASD · Move  /  Drag · Look';
  const next=pick();state.interaction=next?.id??null;prompt.hidden=!next;
  if(next){promptLabel.textContent=next.label;prompt.dataset.target=next.id;}
 }
 function canMove(x,z,ride=false){
  const a=ride?.30:.19,roomMin=-2.08,roomMax=2.08;
  if(state.area==='room')return x>roomMin+a&&x<roomMax-a&&z>-2.14+a&&z<2.115-a&&!insideBlocks.some(o=>x>o.x0-a&&x<o.x1+a&&z>o.z0-a&&z<o.z1+a);
  if(route.streets&&!route.streets.some(([x0,x1,z0,z1])=>x>x0+a*.4&&x<x1-a*.4&&z>z0+a*.4&&z<z1-a*.4))return false;
  return x>B.minX+a&&x<B.maxX-a&&z>B.minZ+a&&z<B.maxZ-a&&!(route.obstacles??[]).some(o=>x>o.x0-a&&x<o.x1+a&&z>o.z0-a&&z<o.z1+a);
 }
 function physics(dx,dz){
  if(canMove(p.x+dx,p.z,state.rides))p.x+=dx;
  if(canMove(p.x,p.z+dz,state.rides))p.z+=dz;
 }
 function transition(to){
  state.area=to;room.visible=to==='room';exterior.visible=room.visible;route.root.visible=!room.visible;state.inspect=null;drawNote(null);state.rides=false;
  if(to==='route'){
   p.set(entrance.x,entrance.y??0,entrance.z);state.camYaw=state.bodyYaw=2.73;actor.setOutside?.(true);
   coverSun(true);animateCut();
  }
  first=true;
 }
 function animateCut(){
  const cut=document.querySelector('#game-cut');cut.hidden=false;cut.classList.remove('unmask');
  if(!manual)requestAnimationFrame(()=>cut.classList.add('unmask'));else cut.hidden=true;
 }
 function interact(){
  const target=pick();if(!target)return false;
  if(target.id==='close'){state.inspect=null;drawNote(null);uiSync();return true;}
  if(target.id==='door'){transition('route');uiSync();return true;}
  if(target.id==='bike'){
   state.rides=true;state.mountTime=0;state.bodyYaw=state.camYaw=Math.PI;
   p.set(bike.root.position.x,bike.root.position.y,bike.root.position.z);bike.root.rotation.z=0;bike.setParked?.(false);
   if(bike.kickstand)bike.kickstand.visible=false;
   first=true;uiSync();return true;
  }
  if(target.id==='dismount'){
   state.rides=false;
   const side=canMove(p.x-.45,p.z)?-.45:.41;
   if(canMove(p.x+side,p.z))p.x+=side;
   bike.root.rotation.z=.066;bike.setParked?.(true);if(bike.kickstand)bike.kickstand.visible=true;uiSync();return true;
  }
  if(target.id==='school'){
   state.reached=true;state.seen.add('school');
   drawNote({id:'school',title:'School gate',text:state.rides?'The ride cut a minute off the hill.':'He took the long way down the hill.'});uiSync();return true;
  }
  state.inspect=target;state.inspectTime=0;state.seen.add(target.id);
  state.bodyYaw=Math.atan2(target.x-p.x,target.z-p.z);drawNote(target);uiSync();return true;
 }
 function follow(dt,cut=false){
  const waking=state.phase==='wake';
  const n=state.camYaw,near=state.area==='room';
  const height=near?1.91:2.65;
  const distance=near?1.66:3.12;
  const offset=near?.54:.60;
  if(waking){
   const t=clamp(state.time/WAKE_DURATION,0,1);
   desired.set(lerp(.20,.46,t),lerp(1.72,1.91,t),lerp(.41,.43,t));
   look.set(lerp(-1.04,-.55,t),lerp(.94,1.21,t),lerp(-1.18,-.72,t));
  }else{
   // Orbital offset keeps feet, facing and the usable prop visible without a snap.
   desired.set(p.x-Math.sin(n)*distance+Math.cos(n)*offset,p.y+height+state.pitch,p.z-Math.cos(n)*distance-Math.sin(n)*offset);
   look.set(p.x+Math.sin(n)*.50+Math.cos(n)*.23,p.y+(near?1.12:1.22)+state.pitch*.68,p.z+Math.cos(n)*.50-Math.sin(n)*.23);
   if(!near){
    desired.z=Math.min(3.55,desired.z);
    if(commute&&p.z>-.7&&Math.abs(p.x)<2.5&&desired.z>2.75){
     // Frame the player and the parked bicycle from below the entry canopy.
     desired.y=Math.min(2.21,desired.y);
    }
   }
   if(near){desired.x=clamp(desired.x,-1.949,1.949);desired.z=clamp(desired.z,-2.035,2.005);}
  }
  if(first||cut||manual){camera.position.copy(desired);from.copy(look);first=false;}
  else{const a=1-Math.exp(-6.8*dt);camera.position.lerp(desired,a);from.lerp(look,a);}
  camera.fov=near?54:58;camera.updateProjectionMatrix();camera.lookAt(from);
 }
 function simulate(dt,screen=[0,0],absolute=false){
  const limit=manual?.12:commute?(state.phase==='wake'?.25:.10):.052;
  const n=Math.min(Math.max(dt,0),limit);
  state.time+=n;
  if(state.phase==='wake'){
   const w=sampleWake(Math.min(state.time,WAKE_DURATION));
   p.set(w.x,w.y,w.z);actor.root.position.copy(p);state.bodyYaw=w.yaw;actor.root.rotation.y=w.yaw;
   poseAvatar(actor,'wake',state.time,0);
   if(state.time>=WAKE_DURATION){
    state.phase='active';state.camYaw=2.72;state.bodyYaw=w.yaw;p.y=0;
   }
   follow(n);uiSync();render();return;
  }
  const m=Math.min(1,Math.hypot(...screen));
  if(state.rides)state.mountTime+=n;
  let wx=0,wz=0;
  if(m>.001&&!state.inspect&&!state.reached){
   const [a,f]=screen,angle=state.camYaw;
   wx=absolute?a:a*Math.cos(angle)+f*Math.sin(angle);
   wz=absolute?f:-a*Math.sin(angle)+f*Math.cos(angle);
   const l=Math.max(1,Math.hypot(wx,wz));wx/=l;wz/=l;
   const heading=Math.atan2(wx,wz);state.bodyYaw=angleDamp(state.bodyYaw,heading,state.rides?9:13,n);
   const speed=state.rides?4.65:(keys.has('ShiftLeft')?2.78:1.52);
   const x=p.x,z=p.z;physics(wx*speed*n,wz*speed*n);
   const actual=Math.hypot(p.x-x,p.z-z);
   if(commute&&state.area==='route'){
    if(state.waypoint===0&&p.x<-5.0&&p.z<-10.94&&p.z>-14.37)state.waypoint=1;
    if(state.waypoint===1&&p.x<-25.7&&p.z<-15.3)state.waypoint=2;
   }
   state.walkTime+=n;
   if(state.rides){
    bike.root.position.x=p.x;bike.root.position.z=p.z;bike.root.rotation.y=state.bodyYaw;
    for(const wheel of (bike.wheels??[]))wheel.rotation.x+=actual/(bike.fit?.radius??.356);
    if(bike.pedals?.rotation)bike.pedals.rotation.x+=actual*2.9;
    if(bike.handlebar?.rotation)bike.setSteering?.(damp(bike.handlebar.rotation.y,Math.atan2(Math.sin(heading-state.bodyYaw),Math.cos(heading-state.bodyYaw))*.55,12,n));
   }
   if(state.rides)state.mountTime=Math.max(state.mountTime,.86);
   poseAvatar(actor,state.rides?'bike':speed>2?'run':actual>.0005?'walk':'stand',state.walkTime,speed);
  }else if(state.inspect){
   state.inspectTime+=n;poseAvatar(actor,'inspect',state.inspectTime,0);
  }else if(state.rides){
   poseAvatar(actor,state.mountTime<.84?'mount':'bike',state.mountTime<.84?state.mountTime:state.walkTime,.0);
  }else{poseAvatar(actor,'stand',state.time,.0);}
  actor.root.rotation.y=state.bodyYaw;
  actor.root.position.copy(p);
  if(state.rides){
   const fit=bike.fit?.seat??[0,.937,-.257],w=clamp(state.mountTime/.84,0,1);
   actor.root.position.x+=Math.sin(state.bodyYaw)*(fit[2]+.025)*w;
   actor.root.position.z+=Math.cos(state.bodyYaw)*(fit[2]+.025)*w;
   actor.root.position.y+=(fit[1]-.761)*w;
  }
  follow(n);uiSync();render();
 }
 function stepInput(dt){
  if(manual)return;
  let x=0,z=0;
  for(const k of keys)if(keyDirs[k]){x+=keyDirs[k][0];z+=keyDirs[k][1];}
  simulate(dt,[x,z]);
 }
 function down(e){
  if(keyDirs[e.code]){e.preventDefault();keys.add(e.code);}
  if(e.code==='ShiftLeft')keys.add(e.code);
  if(!e.repeat&&(e.code==='KeyE'||(e.code==='Escape'&&state.inspect))){e.preventDefault();interact();}
 }
 function up(e){keys.delete(e.code);}
 function blur(){keys.clear();}
 const stop=(e)=>{drag=null;lastPointer=e?.timeStamp??lastPointer;};
 const pointerDown=e=>{drag={x:e.clientX,y:e.clientY};view.setPointerCapture(e.pointerId);};
 const move=e=>{if(!drag||e.timeStamp<lastPointer)return;state.camYaw-=(e.clientX-drag.x)*.0050;state.pitch=clamp(state.pitch+(e.clientY-drag.y)*.004,-.33,.57);drag={x:e.clientX,y:e.clientY};};
 window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);
 view.addEventListener('pointerdown',pointerDown);view.addEventListener('pointermove',move);view.addEventListener('pointerup',stop);view.addEventListener('pointercancel',stop);
 prompt.onclick=interact;document.querySelector('#note-dismiss').onclick=interact;
 for(const b of document.querySelectorAll('[data-game-move]')){
  const k=b.dataset.gameMove;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(k);};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(k);
 }
 const data=()=>({area:state.area,phase:state.phase,time:state.time,position:p.toArray(),camera:camera.position.toArray(),prompt:state.interaction,rides:state.rides,reached:state.reached,seen:[...state.seen],inspect:state.inspect?.id??null,shown:actor.root.visible,waypoint:state.waypoint,bikePosition:bike.root.position.toArray()});
 const test=manual?{
  advance:(n,x=0,z=0)=>{for(let k=0;k<n;k++)simulate(1/30,[x,z],true);return data();},
  viewAt:(yaw,pitch=0)=>{state.camYaw=yaw;state.pitch=pitch;follow(1/30,true);render();return data();},
  wakeAt:t=>{if(state.phase!=='wake')throw Error('Not waking');state.time=t;simulate(0);return data();}
 }:{};
 simulate(0);
 return {tick:stepInput,interact,current:data,actor:actor.root,route:route.root,...test};
}
