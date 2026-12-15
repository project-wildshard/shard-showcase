import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {thunderLocal,thunderSeat,blueFaultSeat,blueFaultV,BLUE_FAULT_END} from './thunderglass-basin-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1064,height:604},helm={width:415,height:303},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active,weather:s.weather};});
 await p.goto(url+'?entry=thunderglass-blue-fault&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 const start=await get(),steer=nativeSteering(p,{x:207,y:161,low:42,high:373});
 assert(start.r==='Thunderglass Basin'&&start.weather==='thunderglass'&&start.p.y>126&&start.c===121);
 let q=start,distance=0,next=200,wide=0,maxStep=0,samples=0,time=Date.now(),old=start,arrived=false;
 const go=async()=>{await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');};
 const stop=async()=>{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');};
 await go();
 try{for(let cap=Date.now()+1600000;Date.now()<cap;){
  const cur=await get(),s=thunderLocal(cur.p.x,cur.p.z).s,z=blueFaultSeat(s);
  const step=Math.hypot(cur.p.x-q.p.x,cur.p.z-q.p.z);distance+=step;maxStep=Math.max(step,maxStep);q=cur;samples++;
  const miss=Math.hypot(cur.p.x-z.x,cur.p.z-z.z);wide=Math.max(miss,wide);
  assert(cur.m==='walking'&&cur.r===start.r&&cur.c===121&&miss<28&&step<135&&!errors.length,JSON.stringify({cur,distance,miss,errors}));
  if(distance>=next){next+=200;console.log(JSON.stringify({distance,s,y:cur.p.y,miss}));}
  if(s>BLUE_FAULT_END-35){arrived=true;break;}
  if(Date.now()-time>3900){if(Math.hypot(cur.p.x-old.p.x,cur.p.z-old.p.z)<1){await stop();await go();}time=Date.now();old=cur;}
  await steer.look(cur.p,blueFaultSeat(s+(miss>5?16:27)));
  await new Promise(r=>setTimeout(r,172));
 }}finally{await stop();await steer.stop();}
 const decline=start.p.y-q.p.y;
 assert(arrived&&distance>1620&&decline>67&&samples>32);
 console.log(JSON.stringify({arrived,nativeFootMetres:distance,decline,y:q.p.y,samples}));
 await p.setViewportSize(view);
 const portrait=nativeSteering(p,{x:526,y:275,low:99,high:957});
 const target=thunderSeat(1298,blueFaultV(1298)+18),pitch=Math.atan2(74-q.p.y,Math.hypot(target.x-q.p.x,target.z-q.p.z));
 await portrait.look(q.p,target,Math.round((q.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const shot=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.972).split(',')[1]),'base64');
 assert(shot.length>19000&&!errors.length);
 await writeFile(out+'/Thunderglass-Blue-Fault-Native.jpg',shot);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:distance,continuousFromSlateLip:true,declineMetres:decline,samples,maxSampleMetres:maxStep,largestOffTrailMetres:wide,cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
