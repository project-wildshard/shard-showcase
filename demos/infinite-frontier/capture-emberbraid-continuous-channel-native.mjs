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
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,weather:s.weather,horizon:s.horizon};});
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
 const target=emberSeat(482,emberAxis(482)-740);
 const aim=Math.atan2(128-q.p.y,Math.hypot(target.x-q.p.x,target.z-q.p.z));
 await steer.look(q.p,target,Math.round((q.p.pitch-aim)/.004));await steer.stop();
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>20000&&!errors.length);await writeFile(out+'/Emberbraid-Rim-Matched-Native.jpg',jpg);
 const quality=async val=>{
  await p.evaluate(v=>{const s=document.querySelector('#graphics-quality');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));},val);
  await p.waitForFunction(v=>window.frontierState().graphics.mode===v,val,{timeout:100000});
 };
 await quality('fast');
 await p.keyboard.press('g');
 await p.waitForFunction(()=>window.frontierState().travelMode==='survey sail',{}, {timeout:85000});
 await p.keyboard.down('Space');
 try{await p.waitForFunction(()=>window.frontierState().player.y>266,{}, {timeout:160000});}
 finally{await p.keyboard.up('Space');}
 const up=await get();
 assert(up.horizon.emberDetail&&up.horizon.triangles>15000&&up.p.y>266);
 await quality('high');
 const airPitch=Math.atan2(127-up.p.y,Math.hypot(target.x-up.p.x,target.z-up.p.z));
 await steer.look(up.p,target,Math.round((up.p.pitch-airPitch)/.004));await steer.stop();
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const wider=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(wider.length>26000&&!errors.length);await writeFile(out+'/Emberbraid-Continuous-Channel-Native.jpg',wider);
 let reelFlightMetres=0;
 if(process.env.FRONTIER_NATIVE_REEL==='1'){
  await p.evaluate(()=>{
   const canvas=document.querySelector('canvas'),records=[];
   const film=new MediaRecorder(canvas.captureStream(16),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:2400000});
   film.ondataavailable=e=>{if(e.data.size)records.push(e.data);};
   window.finishEmberFlight=()=>new Promise(resolve=>{
    film.onstop=()=>{const r=new FileReader();r.onloadend=()=>resolve(String(r.result).split(',')[1]);r.readAsDataURL(new Blob(records,{type:film.mimeType}));};
    film.stop();
   });
   film.start(660);
  });
  await p.keyboard.down('ArrowRight');
  try{
   for(let t=Date.now()+85000;Date.now()<t;){
    const now=await get();reelFlightMetres=Math.hypot(now.p.x-up.p.x,now.p.z-up.p.z);
    if(reelFlightMetres>74)break;
    await new Promise(r=>setTimeout(r,185));
   }
  }finally{await p.keyboard.up('ArrowRight');}
  const data=Buffer.from(await p.evaluate(()=>window.finishEmberFlight()),'base64');
  if(reelFlightMetres>62&&data.length>12000)await writeFile(out+'/Emberbraid-Red-Ramparts-Native-Reel.webm',data);
 }
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:distance,measuredRimMetres:max,altitude:q.p.y,aerialAltitude:up.p.y,reelFlightMetres,horizonTriangles:up.horizon.triangles,weather:q.weather,cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
