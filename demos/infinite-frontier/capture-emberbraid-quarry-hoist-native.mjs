import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {rustLocal,rustDeck} from './emberbraid-rustspan-field.mjs';
import {emberLocal,emberAxis,emberSeat,emberQuarryAt,emberQuarryAtDistance,EMBER_QUARRY_LENGTH} from './emberbraid-fan-field.mjs';
import {EMBER_QUARRY_TRAVERSED} from './emberbraid-quarry-expedition.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1016,height:586},helm={width:458,height:308},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,talus:s.emberTalus,hoist:s.emberHoist,journey:s.emberQuarryJourney,j:s.expeditions.completed};});
 await p.goto(url+'?entry=emberbraid-quarry-scout&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const x=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...x);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);
 const steer=nativeSteering(p,{x:229,y:174,low:45,high:414}),first=await get();
 assert(first.r==='Emberbraid Fan'&&first.m==='walking'&&first.journey.stage===0&&first.hoist.towers===2&&first.hoist.minGroundClearance>4.9);
 let q=first,walked=0,step=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+1800000;Date.now()<t;){
   const u=await get(),b=rustLocal(u.p.x,u.p.z);walked+=Math.hypot(u.p.x-q.p.x,u.p.z-q.p.z);q=u;
   assert(q.r===first.r&&q.m==='walking'&&q.c===121&&!errors.length,JSON.stringify({q,errors}));
   const x=emberLocal(q.p.x,q.p.z),h=emberQuarryAt(x.s,x.v);
   assert(q.hoist?.cableCarrier&&h?.dist<15&&!q.j.includes(EMBER_QUARRY_TRAVERSED),JSON.stringify({q,h}));
   step=h.along;
   if(h.along>EMBER_QUARRY_LENGTH-5.8)break;
   await steer.look(q.p,emberQuarryAtDistance(h.along+(h.dist>5?9:14)));
   await new Promise(r=>setTimeout(r,173));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 assert(walked>99&&q.p.y>200&&step>EMBER_QUARRY_LENGTH-6&&Math.abs(q.hoist.phase-first.hoist.phase)>.008);
 const ground=q.p,move=nativeSteering(p,{x:226,y:171,low:44,high:413}),west=emberSeat(564,emberAxis(564)-747);
 await p.keyboard.press('g');await p.waitForFunction(()=>window.frontierState().travelMode==='survey sail',{}, {timeout:100000});
 await p.keyboard.down('Space');
 try{await p.waitForFunction(()=>window.frontierState().player.y>285,{}, {timeout:120000});}
 finally{await p.keyboard.up('Space');}
 await move.look((await get()).p,west);await move.stop();
 await p.keyboard.down('ArrowUp');
 try{for(let time=Date.now()+160000;Date.now()<time;){
  const a=await get();if(Math.hypot(west.x-a.p.x,west.z-a.p.z)<13)break;
  await move.look(a.p,west);await new Promise(r=>setTimeout(r,170));
 }}finally{await p.keyboard.up('ArrowUp');await move.stop();}
 const air=await get();assert(air.m==='survey sail'&&air.p.y>284&&Math.hypot(ground.x-air.p.x,ground.z-air.p.z)>49);
 await p.setViewportSize(view);
 const portrait=nativeSteering(p,{x:502,y:270,low:83,high:934});
 const viewPoint=emberSeat(617,emberAxis(601)-673),pitch=Math.atan2(242-air.p.y,Math.hypot(viewPoint.x-air.p.x,viewPoint.z-air.p.z));
 await portrait.look(air.p,viewPoint,Math.round((air.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>17000&&!errors.length);await writeFile(out+'/Emberbraid-Copper-Quarry-Hoist-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walked,heightGained:q.p.y-first.p.y,finishedAt:q.p.y,haul:q.hoist,carrierTraveled:Math.abs(q.hoist.phase-first.hoist.phase),quarryReachedOnFoot:true,cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
