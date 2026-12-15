import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {emberRimPoint,emberLocal,emberAxis,emberSeat} from './emberbraid-fan-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const screen={width:1000,height:578},p=await b.newPage({viewport:screen}),errors=[];
 const steer=nativeSteering(p,{x:470,y:259,low:89,high:883});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,weather:s.weather};});
 await p.goto(url+'?entry=emberbraid-rim&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const a=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...a);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();assert(first.r==='Emberbraid Fan'&&first.weather==='ember'&&first.c===121&&!errors.length,JSON.stringify({first,errors}));
 let max=0,q=first,f=emberLocal(first.p.x,first.p.z),distance=0,last=first.p;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+420000;Date.now()<t;){
   q=await get();
   assert(q.r===first.r&&q.m==='walking'&&q.c===121&&q.p.y>100&&!errors.length,JSON.stringify({q,errors}));
   const w=emberLocal(q.p.x,q.p.z),aim=emberRimPoint(w.s+19);
   distance+=Math.hypot(q.p.x-last.x,q.p.z-last.z);last=q.p;max=Math.max(max,w.s-f.s);
   if(max>116)break;
   await steer.look(q.p,aim);await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 assert(max>116&&distance>112);
 const target=emberSeat(662,emberAxis(662));
 const aim=Math.atan2(11-q.p.y,Math.hypot(target.x-q.p.x,target.z-q.p.z));
 await steer.look(q.p,target,Math.round((q.p.pitch-aim)/.004));await steer.stop();
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>20000&&!errors.length);await writeFile(out+'/Emberbraid-Three-Waters-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:distance,measuredRimMetres:max,altitude:q.p.y,weather:q.weather,cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
