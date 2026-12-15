import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {rustLocal,rustSeat,rustDeck} from './emberbraid-rustspan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:950,height:552},helm={width:487,height:325};
 const p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const x=window.frontierState();return {p:x.player,r:x.region,m:x.travelMode,c:x.liveChunks,s:x.rustspan};});
 const image=async n=>{
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(jpg.length>16000);await writeFile(out+'/'+n+'.jpg',jpg);
 };
 await p.goto(url+'?entry=emberbraid-rustspan&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const pt=await p.locator('#walk').evaluate(e=>{const b=e.getBoundingClientRect();return[b.x+b.width*.5,b.y+b.height*.5];});
 await p.mouse.click(...pt);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();
 assert(first.r==='Emberbraid Fan'&&first.s.bays===5&&first.c===121&&rustLocal(first.p.x,first.p.z).v>102&&!errors.length);
 await p.setViewportSize(helm);
 let q=first,mid=null,dist=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+480000;Date.now()<t;){
   const a=await get(),m=rustLocal(a.p.x,a.p.z);
   assert(a.m==='walking'&&a.r===first.r&&a.c===121&&Math.abs(m.u)<.7&&!errors.length,JSON.stringify({a,m,errors}));
   dist+=Math.hypot(a.p.x-q.p.x,a.p.z-q.p.z);q=a;
   if(!mid&&Math.abs(m.v)<10){
    const streambed=groundAtWalk(q.p.x,q.p.z);
    assert(streambed<WATER-6&&Math.abs(q.p.y-rustDeck(m.v))<.15);
    mid={streambed,walkingHeight:q.p.y,waterline:WATER};
    console.log(JSON.stringify({mid,walked:dist}));
   }
   if(m.v< -104)break;
   await new Promise(r=>setTimeout(r,190));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(mid&&rustLocal(q.p.x,q.p.z).v< -104&&dist>202&&!errors.length);
 const farWitness=q.p;
 const side=rustSeat(87,-113),center=rustSeat(0,-18),steer=nativeSteering(p,{x:244,y:184,low:47,high:444});
 await p.keyboard.press('g');await p.waitForFunction(()=>window.frontierState().travelMode==='survey sail',{}, {timeout:85000});
 await steer.look(q.p,side);await steer.stop();
 await p.keyboard.down('Space');
 try{await p.waitForFunction(()=>window.frontierState().player.y>61,{}, {timeout:100000});}
 finally{await p.keyboard.up('Space');}
 await p.keyboard.down('ArrowUp');
 try{for(let t=Date.now()+130000;Date.now()<t;){
  q=await get();if(Math.hypot(q.p.x-side.x,q.p.z-side.z)<14)break;
  await steer.look(q.p,side);await new Promise(r=>setTimeout(r,166));
 }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
 assert(Math.hypot(q.p.x-farWitness.x,q.p.z-farWitness.z)>72&&q.p.y>60);
 await p.setViewportSize(view);
 const portrait=nativeSteering(p,{x:462,y:243,low:78,high:843});
 const pitch=Math.atan2(15-q.p.y,Math.hypot(q.p.x-center.x,q.p.z-center.z));
 await portrait.look(q.p,center,Math.round((q.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const c=document.querySelector('#graphics-quality');c.value='high';c.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await image('Emberbraid-Rustspan-Walked-and-Surveyed-Native');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({continuousFootMetres:dist,landedWestBank:true,mid,bays:q.s.bays,proofFlightMetres:Math.hypot(q.p.x-farWitness.x,q.p.z-farWitness.z),cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
