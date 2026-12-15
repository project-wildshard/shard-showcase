import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {emberLocal,emberAxis,emberSeat,gypsumRouteSeat,GYPSUM_CROWNS} from './emberbraid-fan-field.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1060,height:600},helm={width:423,height:311},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active};});
 await p.goto(url+'?entry=emberbraid-gypsum-crowns&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let last=await get(),walk=0,lastAt=Date.now(),lastReported=0,check=last;
 assert(last.r==='Emberbraid Fan'&&last.m==='walking'&&last.c===121);
 const push=async()=>{await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');};
 const stop=async()=>{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');};
 const steer=nativeSteering(p,{x:211,y:166,low:42,high:380});await push();
 try{for(let cap=Date.now()+420000;Date.now()<cap;){
  const a=await get(),q=emberLocal(a.p.x,a.p.z);
  walk+=Math.hypot(a.p.x-last.p.x,a.p.z-last.p.z);last=a;
  assert(a.m==='walking'&&a.c===121&&a.r==='Emberbraid Fan'&&!errors.length);
  if(walk>=lastReported+30){console.log(JSON.stringify({walk,s:q.s}));lastReported=walk;}
  if(q.s>7208)break;
  if(Date.now()-lastAt>3500){if(Math.hypot(a.p.x-check.p.x,a.p.z-check.p.z)<1){await stop();await push();}lastAt=Date.now();check=a;}
  await steer.look(a.p,gypsumRouteSeat(q.s+21));await new Promise(r=>setTimeout(r,174));
 }}finally{await stop();await steer.stop();}
 assert(walk>138&&last.p.y>73&&emberLocal(last.p.x,last.p.z).s>7208);
 await p.setViewportSize(view);const aim=emberSeat(7351,emberAxis(7351)+916),q=last.p,
  pitch=Math.atan2(158-q.y,Math.hypot(aim.x-q.x,aim.z-q.z)),portrait=nativeSteering(p,{x:526,y:271,low:98,high:961});
 await portrait.look(q,aim,Math.round((q.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:85000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const bytes=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(bytes.length>19000&&!errors.length);await writeFile(out+'/Emberbraid-Gypsum-Crowns-Native.jpg',bytes);
 const a=emberSeat(GYPSUM_CROWNS.west,emberAxis(GYPSUM_CROWNS.west)+913),d=emberSeat(GYPSUM_CROWNS.east,emberAxis(GYPSUM_CROWNS.east)+998);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,terrainCrownHeights:[groundAtWalk(a.x,a.z),groundAtWalk(d.x,d.z)],
  visibleFromWalkingRoute:true,cells:last.c,errors},null,2)+'\n');
}finally{await b.close();}
