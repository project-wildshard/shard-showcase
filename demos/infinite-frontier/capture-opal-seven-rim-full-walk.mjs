// Drive the live player through the visible road using ordinary controls.
// No changes to player state, route, collisions, simulation rate or camera.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {OPAL_RIM_RANGE,OPAL_RIM_MARK,opalRimTrail,opalRimSideDistance} from './opal-west-rim.mjs';
import {opalLocal} from './opal-terraces.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:550,height:312}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const z=window.frontierState();return {p:z.player,road:z.opalRimPath?.sideDistance,region:z.region,mode:z.travelMode,live:z.liveChunks,active:z.active,token:window.eastRoadAudit}});
 const raw=get;const sample=async()=>{const q=await raw();q.road={...opalLocal(q.p.x,q.p.z),distance:q.road};return q};
 const check=(q)=>assert(q.live===121&&q.region==='Opal Terraces'&&q.mode==='walking'&&!errors.length,JSON.stringify({q,errors}));
 await p.goto(url+'?entry=opal-rim-head&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const run=await p.evaluate(()=>window.eastRoadAudit=crypto.randomUUID()),first=await sample();check(first);
 const hit=await p.locator('#walk').evaluate(e=>{const k=e.getBoundingClientRect();return [k.x+k.width*.5,k.y+k.height*.5]});
 await p.mouse.click(...hit);
 await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const [start,end]=OPAL_RIM_RANGE,begin=first.road.s;
 assert(begin>start&&begin<start+12&&first.road.distance<.01);
 const rotate=async (current,wanted)=>{
  const a=Math.atan2(Math.sin(wanted-current),Math.cos(wanted-current));
  if(Math.abs(a)<.025)return;
  // Canvas drag is the same .005-radian-per-pixel input a person uses.
  const dx=Math.max(-101,Math.min(101,Math.round(-a/.005)));
  await p.mouse.move(280,150);await p.mouse.down();await p.mouse.move(280+dx,150);await p.mouse.up();
 };
 let walked=0,longStep=0,furthest=begin,logged=begin,maxOffset=0,inBounds=0,total=0,final,last=first.p,nearAt=Date.now();const tiles=new Set();
 const startRecording=()=>p.evaluate(()=>{
  const chunks=[],can=document.querySelector('canvas'),rec=new MediaRecorder(can.captureStream(12),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1800000});
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  window.eastRoadRecording=()=>new Promise(resolve=>{rec.onstop=()=>{const f=new FileReader();f.onloadend=()=>resolve(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(chunks,{type:rec.mimeType}));};rec.stop();});
  rec.start(500);
 });
 let recording=false;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let until=Date.now()+1600000;Date.now()<until;){
   const q=await sample();check(q);assert(q.token===run&&q.active&&q.road?.s>=start-1,JSON.stringify(q));
   const d=Math.hypot(q.p.x-last.x,q.p.z-last.z);assert(d<58,'A player sample jumped across the road');
   maxOffset=Math.max(maxOffset,q.road.distance);total++;if(q.road.distance<5.5)inBounds++;
   assert(q.road.distance<14,JSON.stringify(q));
   longStep=Math.max(longStep,d);walked+=d;last=q.p;
   tiles.add(Math.floor(q.p.x/256)+':'+Math.floor(q.p.z/256));
   if(q.road.s>furthest+.28){furthest=q.road.s;nearAt=Date.now();}
   assert(Date.now()-nearAt<42000,'Player stopped making real road progress');
   if(furthest>logged+450){logged=furthest;console.log(JSON.stringify({roadMetres:walked,axial:furthest-begin,offset:q.road.distance,cells:tiles.size}));}
   const remaining=Math.hypot(q.p.x-OPAL_RIM_MARK.x,q.p.z-OPAL_RIM_MARK.z);
   if(q.road.s>end-17&&remaining<21){final=q;break;}
   if(!recording&&q.road.s>end-250){await startRecording();recording=true;}
   const goal=opalRimTrail(Math.min(end,q.road.s+17));
   await rotate(q.p.yaw,Math.atan2(goal.x-q.p.x,goal.z-q.p.z));
   await new Promise(r=>setTimeout(r,130));
  }
 }finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 assert(final&&walked>6910&&tiles.size>=22&&inBounds/total>.92&&recording,JSON.stringify({walked,inBounds,total,maxOffset}));
 const data=Buffer.from(await p.evaluate(()=>window.eastRoadRecording()),'base64');assert(data.length>8000);
 await writeFile(out+'/Opal-Last-250m-on-Seven-Rim-Trail.webm',data);
 const image=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.968).split(',')[1]),'base64');
 if(image.length>7500)await writeFile(out+'/Opal-Seven-Rim-Arrival-Native.jpg',image);
 await writeFile(out+'/receipt.json',JSON.stringify({actualWalkMetres:walked,axialMetres:furthest-begin,distinctTileCentres:tiles.size,maximumPositionSample:longStep,maximumCrossTrackError:maxOffset,percentNearRoad:inBounds/total*100,nativeGroundMode:true,sameSession:true,errors},null,2)+'\n');
}finally{await browser.close();}
