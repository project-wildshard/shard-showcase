import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {morrowLocal,morrowSeat,morrowTrail,morrowChannel} from './morrowpine-basin-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1116,height:630}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=async()=>{
  const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,woods:f.morrowPines,rocks:f.morrowTrailRocks,fern:f.morrowFernFloor,mist:f.morrowMist,weather:f.weather,active:f.active};});
  assert(q.mode==='walking'&&q.region==='Morrowpine Basin'&&q.cells===121&&q.weather==='morrow'&&q.woods?.adults>130&&q.woods?.stagedStems===46&&q.woods?.sculptedSprays>1000&&q.fern?.compactFronds>6000&&q.rocks?.count===26&&q.rocks?.faces===3380&&q.woods?.sprays>14500&&q.fern?.ferns>160&&q.fern?.pinnae>6000&&q.mist?.sheets===6&&q.fern?.stones>300&&q.fern?.deadwood>8&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 const photos=async name=>{
  const data=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.971).split(',')[1]),'base64');
  assert(data.length>15500);await writeFile(out+'/'+name,data);
 };
 const look=async (q,w,pitch=0)=>{
  const angle=Math.atan2(w.x-q.p.x,w.z-q.p.z);
  let n=Math.round(-Math.atan2(Math.sin(angle-q.p.yaw),Math.cos(angle-q.p.yaw))/.005);
  if(Math.abs(n)<4&&!pitch)return;
  do{const a=Math.max(-240,Math.min(240,n));n-=a;
   await p.mouse.move(546,312);await p.mouse.down();await p.mouse.move(546+a,312+pitch);await p.mouse.up();pitch=0;
  }while(Math.abs(n)>3);
 };
 await p.goto(url+'?entry=morrowpine&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const first=await get();await photos('Morrowpine-Physical-Spruce-Approach.jpg');
 const a0=morrowLocal(first.p.x,first.p.z);await look(first,morrowSeat(a0.s+21,morrowTrail(a0.s+21)));
 let q=first,dist=0,previous=q.p,maxDeviation=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+360000;Date.now()<t&&dist<90;){
   q=await get();const a=morrowLocal(q.p.x,q.p.z);
   maxDeviation=Math.max(maxDeviation,Math.abs(a.v-morrowTrail(a.s)));
   dist+=Math.hypot(q.p.x-previous.x,q.p.z-previous.z);previous=q.p;
   await look(q,morrowSeat(a.s+24,morrowTrail(a.s+24)));await new Promise(r=>setTimeout(r,160));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const end=morrowLocal(q.p.x,q.p.z),bank=morrowSeat(end.s,morrowChannel(end.s)),bed=groundAtWalk(bank.x,bank.z);
 assert(dist>88&&bed<WATER-7&&maxDeviation<14&&!errors.length,JSON.stringify({dist,bed,q,maxDeviation}));
 await look(q,morrowSeat(end.s+20,morrowTrail(end.s+20)+7),-14);
 await p.evaluate(()=>{
  const select=document.querySelector('#graphics-quality');
  select.value='high';select.dispatchEvent(new Event('change',{bubbles:true}));
 });
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:90000});
 await new Promise(r=>setTimeout(r,2750));await photos('Morrowpine-Physical-Spruce-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:dist,riverBedElevation:bed,cells:q.cells,canopy:q.woods,rocks:q.rocks,understorey:q.fern,mist:q.mist,motionObserved:q.mist.clock>first.mist.clock,maxDeviation,errors},null,2)+'\n');
}finally{await b.close();}
