import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {emberTowPoint,emberTowAt,EMBER_TOW_LENGTH,emberLocal,emberAxis,emberSeat} from './emberbraid-fan-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const screen={width:1000,height:578},p=await b.newPage({viewport:screen}),errors=[];
 const helm={width:500,height:331},steer=nativeSteering(p,{x:252,y:188,low:48,high:451});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,weather:s.weather,population:s.emberBankLife};});
 await p.goto(url+'?entry=emberbraid-willow-vista&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const a=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...a);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();assert(first.r==='Emberbraid Fan'&&first.weather==='ember'&&first.c===121&&first.population.reedFans>1200&&first.population.individualLeafMask&&!errors.length,JSON.stringify({first,errors}));
 await p.setViewportSize(helm);
 let max=0,q=first,distance=0,last=first.p,reported=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+800000;Date.now()<t;){
   q=await get();
   assert(q.r===first.r&&q.m==='walking'&&q.c===121&&q.p.y>13&&!errors.length,JSON.stringify({q,errors}));
   const w=emberLocal(q.p.x,q.p.z),b=emberTowAt(w.s,w.v);
   assert(b?.dist<13,JSON.stringify({q,b}));
   const aim=emberTowPoint(b.along+14);
   distance+=Math.hypot(q.p.x-last.x,q.p.z-last.z);last=q.p;max=Math.max(max,b.along);
   if(max-reported>180){reported=max;console.log(JSON.stringify({along:max,altitude:q.p.y}));}
   if(max>EMBER_TOW_LENGTH-6)break;
   await steer.look(q.p,aim);await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 assert(max>EMBER_TOW_LENGTH-6&&distance>52&&q.population.willows>50);
 await p.setViewportSize(screen);
 const portrait=nativeSteering(p,{x:470,y:259,low:89,high:883});
 const target=emberSeat(-1059,emberAxis(-1059)+86);
 const aim=Math.atan2(11-q.p.y,Math.hypot(target.x-q.p.x,target.z-q.p.z));
 await portrait.look(q.p,target,Math.round((q.p.pitch-aim)/.004));await portrait.stop();
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>20000&&!errors.length);await writeFile(out+'/Emberbraid-Willow-Leaflets-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:distance,towpathMetres:max,altitudeLost:first.p.y-q.p.y,altitude:q.p.y,weather:q.weather,bankLife:q.population,cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
