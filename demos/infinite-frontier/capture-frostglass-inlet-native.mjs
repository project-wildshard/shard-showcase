import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {CONTINENTAL_ATLAS_SPAN} from './frontier-atlas-model.mjs';
import {FROSTGLASS_MARK,frostShoreSeat,frostglassLocal,frostglassSeat,frostAxis} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:945,height:544},helm={width:462,height:306},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active,weather:s.weather,atlas:s.atlas,sail:s.crosswind};});
 await p.goto(url+'?entry=windcrest-frostglass-flight&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();assert(first.r==='Thunderglass Basin'&&first.m==='walking'&&first.p.y>244&&first.c===121);
 const target=FROSTGLASS_MARK,gap=q=>Math.hypot(target.x-q.p.x,target.z-q.p.z),planned=gap(first);
 assert(planned>18810&&planned<18940);
 await p.evaluate(()=>{document.querySelector('#open-atlas').click();document.querySelector('#atlas-continental').click();});
 await p.waitForFunction(span=>{const f=window.frontierState().atlas;return f.open&&f.ready&&f.span===span;},CONTINENTAL_ATLAS_SPAN,{timeout:210000});
 const targetOK=await p.evaluate(id=>{const button=document.querySelector('button[data-landmark="'+id+'"]');if(!button)return false;button.click();return true;},target.id);
 assert(targetOK);
 await p.waitForFunction(id=>window.frontierState().atlas.target?.id===id&&!window.frontierState().atlas.open,target.id,{timeout:100000});
 await p.keyboard.press('g');await p.keyboard.press('b');await p.setViewportSize(helm);
 let q=first,travel=0,largeStep=0,next=2000;const seen=new Set();
 for(let t=Date.now()+2180000;Date.now()<t;){
  const a=await get();assert(a.m==='survey sail'&&a.c===121&&a.sail.mode!=='blocked'&&!errors.length,JSON.stringify({a,errors}));
  const d=Math.hypot(a.p.x-q.p.x,a.p.z-q.p.z);travel+=d;largeStep=Math.max(largeStep,d);q=a;
  assert(d<1250);
  seen.add(Math.floor(q.p.x/256)+':'+Math.floor(q.p.z/256));
  if(travel>next){next+=2000;console.log(JSON.stringify({travel,gap:gap(q),cells:seen.size}));}
  if(q.sail.mode==='arrival')break;
  await new Promise(r=>setTimeout(r,294));
 }
 assert(q.sail.mode==='arrival'&&travel>18810&&gap(q)<46&&seen.size>64);
 console.log(JSON.stringify({arrived:true,travel,altitude:q.p.y,gap:gap(q),cells:seen.size}));
 await p.keyboard.down('c');
 try{for(let t=Date.now()+320000;Date.now()<t;){
  q=await get();
  if(q.p.y-groundAtWalk(q.p.x,q.p.z)<3.4)break;
  await new Promise(r=>setTimeout(r,190));
 }}finally{await p.keyboard.up('c');}
 const shore=groundAtWalk(q.p.x,q.p.z);
 assert(shore>30&&q.p.y-shore<4.0);
 console.log(JSON.stringify({landedAt:shore,atlasFlight:travel}));
 await p.keyboard.press('g');
 await p.waitForFunction(()=>window.frontierState().travelMode==='walking',{}, {timeout:100000});
 const foot=await get(),steer=nativeSteering(p,{x:228,y:167,low:45,high:417});
 let last=foot,walk=0,was=foot,check=Date.now()+4600;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{for(let t=Date.now()+320000;Date.now()<t;){
  const a=await get();assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.c===121&&a.weather==='frostglass'&&a.p.y>28);
  walk+=Math.hypot(a.p.x-last.p.x,a.p.z-last.p.z);last=a;
  if(walk>128)break;
  if(Date.now()>check){if(Math.hypot(a.p.x-was.p.x,a.p.z-was.p.z)<1){await p.keyboard.up('ArrowUp');await p.keyboard.down('ArrowUp');}was=a;check=Date.now()+4600;}
  const local=frostglassLocal(a.p.x,a.p.z);
  await steer.look(a.p,frostShoreSeat(local.s+22));
  await new Promise(r=>setTimeout(r,185));
 }}finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 assert(walk>124&&!errors.length);
 console.log(JSON.stringify({walkVerified:walk,fromAir:true,current:await get()}));
 await p.setViewportSize(view);
 const portrait=nativeSteering(p,{x:467,y:250,low:86,high:858}),now=await get(),
  goal=frostglassSeat(-75,frostAxis(-75)+135),pitch=Math.atan2(57-now.p.y,Math.hypot(now.p.x-goal.x,now.p.z-goal.z));
 await portrait.look(now.p,goal,Math.round((now.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(jpg.length>19000&&!errors.length);await writeFile(out+'/Frostglass-Inlet-Landfall-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFlightMetres:travel,largestSample:largeStep,distinctTileCentres:seen.size,
 atTargetWithoutTeleport:true,landedAt:shore,nativeFootMetres:walk,cells:now.c,errors},null,2)+'\n');
}finally{await b.close();}
