import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {emberLocal,chalkReachSeat,emberSeat} from './emberbraid-fan-field.mjs';
import {WINDOW_S,WINDOW_V} from './emberbraid-chalk-window.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1108,height:636},helm={width:470,height:322},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active,window:s.chalkWindow};});
 await p.goto(url+'?entry=emberbraid-chalk-window&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);
 const first=await get();assert(first.r==='Emberbraid Fan'&&first.m==='walking'&&first.p.y>98&&first.c===121&&first.window.baseSpan>37);
 let walked=0,last=first,minHeight=Infinity;
 async function hike(to){
  const steer=nativeSteering(p,{x:235,y:176,low:47,high:420});
  await p.bringToFront();
  await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
  let mark=Date.now()+10000,stall=Date.now()+3000,start=await get();
  try{
   for(let t=Date.now()+290000;Date.now()<t;){
    const q=await get(),local=emberLocal(q.p.x,q.p.z);
    assert(q.m==='walking'&&q.c===121&&q.r===first.r&&!errors.length);
    walked+=Math.hypot(last.p.x-q.p.x,last.p.z-q.p.z);last=q;minHeight=Math.min(minHeight,q.p.y);
    if(local.s>=to)return;
    if(Date.now()>mark){console.log(JSON.stringify({phase:'walk',s:local.s,v:local.v,walked,y:q.p.y,yaw:q.p.yaw}));mark=Date.now()+10000;}
    if(Date.now()>stall){if(Math.hypot(q.p.x-start.p.x,q.p.z-start.p.z)<1){await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');} start=q;stall=Date.now()+3000;}
    await steer.look(q.p,chalkReachSeat(local.s+18));
    await new Promise(r=>setTimeout(r,185));
   }
   assert.fail('did not reach trail point '+to);
  }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 }
 async function quality(which){
  await p.evaluate(which=>{const x=document.querySelector('#graphics-quality');x.value=which;x.dispatchEvent(new Event('change',{bubbles:true}));},which);
  await p.waitForFunction(q=>window.frontierState().graphics.mode===q,which,{timeout:85000});
 }
 async function shot(name,x,y,z){
  const q=(await get()).p;await p.setViewportSize(view);
  const portrait=nativeSteering(p,{x:555,y:300,low:110,high:999}),target={x,z};
  const pitch=Math.atan2(y-q.y,Math.hypot(x-q.x,z-q.z));
  await portrait.look(q,target,Math.round((q.pitch-pitch)/.004));await portrait.stop();
  await quality('high');
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(jpg.length>19000&&!errors.length);await writeFile(out+'/'+name,jpg);
  await p.setViewportSize(helm);await quality('fast');
 }
 await hike(WINDOW_S-32);
 const e=emberSeat(WINDOW_S,WINDOW_V);await shot('Emberbraid-Chalk-Window-Approach-Native.jpg',e.x,113.4,e.z);
 await hike(WINDOW_S+25);
 assert(walked>150&&minHeight>100);
 await shot('Emberbraid-Chalk-Window-Exit-Native.jpg',e.x,114.7,e.z);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walked,archReachedFromBench:true,crossedUnderArch:true,minHeight,window:first.window,cells:last.c,errors},null,2)+'\n');
}finally{await b.close();}
