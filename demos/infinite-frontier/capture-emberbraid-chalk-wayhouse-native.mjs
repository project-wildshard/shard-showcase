import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {emberLocal,emberSeat,chalkReachSeat,chalkBench} from './emberbraid-fan-field.mjs';
import {CHALK_WAYHOUSE,chalkWayhouseReviewTarget} from './emberbraid-chalk-wayhouse.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1060,height:600},helm={width:423,height:311},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active,house:s.chalkWayhouse};});
 await p.goto(url+'?entry=emberbraid-chalk-wayhouse&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let last=await get(),walk=0;
 assert(last.r==='Emberbraid Fan'&&last.m==='walking'&&last.c===121&&last.house?.openFloor);
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const journey=async ({goal,aim,run})=>{
  const push=async()=>{if(run)await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');};
  const stop=async()=>{await p.keyboard.up('ArrowUp');if(run)await p.keyboard.up('ShiftLeft');};
  const steer=nativeSteering(p,{x:211,y:166,low:42,high:380});
  let check=last,now=Date.now(),report=walk;
  await steer.look(last.p,aim(last.p));await push();
  try{for(let cap=Date.now()+420000;Date.now()<cap;){
   const a=await get(),q=emberLocal(a.p.x,a.p.z);walk+=dist(a.p,last.p);last=a;
   assert(a.m==='walking'&&a.c===121&&a.r==='Emberbraid Fan'&&a.house?.posts===6&&!errors.length);
   if(walk-report>25){console.log(JSON.stringify({walk,s:q.s,v:q.v}));report=walk;}
   if(goal(last.p))return;
   if(Date.now()-now>3700){if(dist(last.p,check.p)<.6){await stop();await push();}check=a;now=Date.now();}
   await steer.look(a.p,aim(a.p));await new Promise(r=>setTimeout(r,174));
  }}finally{await stop();await steer.stop();}
  throw Error('Did not reach the Windway House through the trail entrance: '+JSON.stringify(last.p));
 };
 async function shot(name,aim,h){
  const q=(await get()).p,portrait=nativeSteering(p,{x:523,y:283,low:98,high:961});await p.setViewportSize(view);
  const pitch=Math.atan2(h-(q.y+1.55),dist(q,aim));await portrait.look(q,aim,Math.round((q.pitch-pitch)/.004));await portrait.stop();
  await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
  await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:85000});
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const bytes=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(bytes.length>19000&&!errors.length);await writeFile(out+'/'+name,bytes);
  await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='fast';x.dispatchEvent(new Event('change',{bubbles:true}));});
  await p.setViewportSize(helm);
 }
 const along=q=>chalkReachSeat(emberLocal(q.x,q.z).s+16);
 await journey({run:true,goal:q=>emberLocal(q.x,q.z).s>8895,aim:along});
 await shot('Emberbraid-Windway-House-Approach-Native.jpg',CHALK_WAYHOUSE,CHALK_WAYHOUSE.deckY+2.9);
 const bend=chalkReachSeat(8917.76);
 await journey({run:false,goal:q=>dist(q,bend)<1.08,aim:()=>bend});
 const c=CHALK_WAYHOUSE,step=emberSeat(8917.68,chalkBench(8917)-10.2);
 await journey({run:false,goal:q=>dist(q,step)<1.12,aim:()=>step});
 const target=chalkWayhouseReviewTarget(),outsideBefore=walk;
 await journey({run:false,goal:q=>dist(q,target)<1.15&&Math.abs(q.y-c.deckY)<.08,aim:()=>target});
 assert(walk>93&&walk-outsideBefore>5&&Math.abs(last.p.y-c.deckY)<.08);
 await shot('Emberbraid-Windway-House-Deck-Native.jpg',emberSeat(8920,chalkBench(8917)-55),91);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,deckReachedOnFoot:true,house:last.house,cells:last.c,errors},null,2)+'\n');
}finally{await b.close();}
