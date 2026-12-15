import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {nacreLocal,nacreSeat,NACRE_HARP_MARK} from './nacre-sound-field.mjs';
import {staveTraceAt,staveTraceLength,staveTracePoint} from './nacre-stavehaven-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:910,height:528},p=await b.newPage({viewport:view}),errors=[];
 const steer=nativeSteering(p,{x:242,y:185,low:41,high:448});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=async()=>{
  const f=await p.evaluate(()=>{const x=window.frontierState();return {p:x.player,r:x.region,m:x.travelMode,cells:x.liveChunks};});
  const q=nacreLocal(f.p.x,f.p.z);return {...f,trail:staveTraceAt(q.s,q.v)};
 };
 await p.goto(url+'?entry=nacre-stavehaven&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const x=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...x);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize({width:496,height:332});
 const first=await get();assert(first.r==='Nacre Sound'&&first.trail.along<5);
 let q=first,dist=0,last=first.p,reported=0,maxOffset=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+760000;Date.now()<t;){
   q=await get();
   assert(q.r==='Nacre Sound'&&q.m==='walking'&&q.cells===121&&q.trail?.dist<11&&!errors.length,JSON.stringify({q,errors}));
   dist+=Math.hypot(q.p.x-last.x,q.p.z-last.z);last=q.p;maxOffset=Math.max(maxOffset,q.trail.dist);
   if(q.trail.along>reported+90){reported=q.trail.along;console.log(JSON.stringify({along:reported,y:q.p.y,dist,maxOffset}));}
   if(q.trail.along>staveTraceLength-5)break;
   const a=staveTracePoint(q.trail.along+12);await steer.look(q.p,nacreSeat(a.s,a.v));
   await new Promise(r=>setTimeout(r,165));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 assert(q.trail.along>staveTraceLength-5&&dist>525&&q.p.y-first.p.y>100,JSON.stringify({q,dist,first}));
 await p.setViewportSize(view);
 const finish=await get(),portrait=nativeSteering(p,{x:452,y:248,low:75,high:840});
 await portrait.look(finish.p,NACRE_HARP_MARK,10);await portrait.stop();
 await p.evaluate(()=>{const mode=document.querySelector('#graphics-quality');mode.value='high';mode.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:85000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const picture=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(picture.length>16000&&!errors.length);await writeFile(out+'/Outer-Nacre-Copper-Rim-Native.jpg',picture);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:dist,trailMetres:staveTraceLength,heightGained:q.p.y-first.p.y,sameSession:true,maxOffset,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
