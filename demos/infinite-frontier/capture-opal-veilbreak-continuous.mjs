import {CONTINENTAL_ATLAS_SPAN} from './frontier-atlas-model.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {VEIL_WEST} from './veilbreak-field.mjs';

const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:560,height:322}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,active:f.active,cells:f.liveChunks,c:f.crosswind,atlas:f.atlas,id:window.veilFlightAudit};});
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const pic=async name=>{
  const data=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
  if(data.length>10500)await writeFile(out+'/'+name,data);
 };
 const record=()=>p.evaluate(()=>{
  const chunks=[],rec=new MediaRecorder(document.querySelector('canvas').captureStream(13),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1400000});
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  window.veilFlightClip=()=>new Promise(resolve=>{rec.onstop=()=>{const f=new FileReader();f.onloadend=()=>resolve(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(chunks,{type:rec.mimeType}));};rec.stop();});
  rec.start(450);
 });
 await p.goto(url+'?entry=opal-terraces&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const id=await p.evaluate(()=>window.veilFlightAudit=crypto.randomUUID()),S=await get();
 assert(S.region==='Opal Terraces'&&S.mode==='walking'&&S.cells===121,JSON.stringify({S,errors}));
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const bearing=Math.atan2(VEIL_WEST.x-S.p.x,VEIL_WEST.z-S.p.z),turn=Math.atan2(Math.sin(bearing-S.p.yaw),Math.cos(bearing-S.p.yaw));
 let remainingYaw=-Math.round(turn/.005);
 while(Math.abs(remainingYaw)>1){
  const dx=Math.max(-230,Math.min(230,remainingYaw));remainingYaw-=dx;
  await p.mouse.move(320,172);await p.mouse.down();await p.mouse.move(320+dx,172);await p.mouse.up();
 }
 await p.keyboard.press('m');
 await p.locator('#atlas-continental').click();
 await p.waitForFunction(span=>{const f=window.frontierState().atlas;return f.open&&f.ready&&f.span===span;},CONTINENTAL_ATLAS_SPAN,{timeout:180000});
 // Atlas landmark list is refreshed alongside the worker. Activate its
 // existing button atomically rather than retaining a stale element handle.
 const picked=await p.evaluate(()=>{
  const node=document.querySelector('button[data-landmark="veilbreak-iron-valley"]');
  if(!node)return false;
  node.click();return true;
 });
 assert(picked,'Veilbreak is visible in the continental landmark list');
 const pinned=await get();assert(pinned.atlas.target?.id===VEIL_WEST.id&&!pinned.atlas.open,JSON.stringify(pinned.atlas));
 await p.keyboard.press('g');await p.keyboard.press('b');
 const distance=q=>Math.hypot(q.p.x-VEIL_WEST.x,q.p.z-VEIL_WEST.z),start=distance(S);
 assert(start>76000&&start<98000);
 console.log(JSON.stringify({startedFrom:S.region,atlas:pinned.atlas.target.id,plannedAirMetres:start}));
 let q=S,last=S.p,walk=0,maxStep=0,samples=0,nextLog=10000,recording=false,mid=false;
 const seen=new Set(),regions=new Set([S.region]);
 for(let deadline=Date.now()+1750000;Date.now()<deadline;){
  q=await get();assert(q.id===id&&q.mode==='survey sail'&&q.cells===121&&!errors.length&&q.c.mode!=='blocked',JSON.stringify({q,errors}));
  samples++;const delta=Math.hypot(q.p.x-last.x,q.p.z-last.z);walk+=delta;maxStep=Math.max(maxStep,delta);last=q.p;
  assert(delta<2000,'Discontinuous terrain travel sample '+delta);
  seen.add(Math.floor(q.p.x/256)+':'+Math.floor(q.p.z/256));regions.add(q.region);
  const remaining=distance(q);
  if(walk>=nextLog){console.log(JSON.stringify({airMetres:walk,remaining,cells:seen.size,region:q.region}));nextLog+=10000;}
  if(!mid&&walk>start*.49){await pic('Continental-Opal-To-Veilbreak-Halfway.jpg');mid=true;}
  if(!recording&&remaining<3750){await record();recording=true;}
  if(q.c.mode==='arrival')break;
  await pause(520);
 }
 assert(q.c.mode==='arrival'&&q.region==='Veilbreak Escarpment'&&walk>start-65&&distance(q)<44&&seen.size>=100&&recording&&mid,JSON.stringify({q,start,walk,samples,cells:seen.size}));
 await pic('Continental-Veilbreak-Arrival-Native.jpg');
 const film=Buffer.from(await p.evaluate(()=>window.veilFlightClip()),'base64');
 assert(film.length>15000);await writeFile(out+'/Continental-Veilbreak-Last-Leg-Native.webm',film);
 const reached={nativeContiguousFlightMetres:walk,atlasGap:distance(q),travelSamples:samples,
   distinctTileCentres:seen.size,largestSample:maxStep,cellsAtArrival:q.cells,regions:[...regions],
   arrival:{x:q.p.x,z:q.p.z,y:q.p.y},sameSession:true,errors};
 await writeFile(out+'/receipt.json',JSON.stringify(reached,null,2)+'\n');
 console.log(JSON.stringify(reached));
 if(process.argv.includes('--land')){
 await p.keyboard.press('g');
 let end=q;
 for(let t=Date.now()+120000;Date.now()<t;){end=await get();if(end.mode==='walking'&&Math.abs(end.p.vy)<.01&&end.p.y<220)break;await pause(300);}
 assert(end.id===id&&end.region==='Veilbreak Escarpment'&&end.mode==='walking'&&end.p.y<220&&!errors.length,JSON.stringify({end,errors}));
 await pic('Continental-Veilbreak-Landed-Native.jpg');
 await writeFile(out+'/landing.json',JSON.stringify({landedAt:{x:end.p.x,z:end.p.z,y:end.p.y},sameSession:true,errors},null,2)+'\n');
 }
}finally{await browser.close();}
