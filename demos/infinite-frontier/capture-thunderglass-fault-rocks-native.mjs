import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {thunderLocal,thunderTrackSeat,thunderSeat} from './thunderglass-basin-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1064,height:604},helm={width:415,height:300},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,forms:s.formations};});
 await p.goto(url+'?entry=thunderglass-lip&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let q=await get(),moved=0;
 assert(q.r==='Thunderglass Basin'&&q.forms.thunderSlate>150&&q.c===121);
 const measure=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),slab=thunderSeat(-528.4446498,-505.8272051);
 async function walkTo(test,aim,fast){
  const steer=nativeSteering(p,{x:206,y:162,low:42,high:373});
  if(fast)await p.keyboard.down('ShiftLeft');
  await p.keyboard.down('ArrowUp');
  try{for(let t=Date.now()+450000;Date.now()<t;){
   const a=await get();moved+=measure(q.p,a.p);q=a;
   assert(a.m==='walking'&&a.c===121&&a.r==='Thunderglass Basin'&&a.forms.thunderSlate>150&&!errors.length);
   if(test(q.p))return;
   await steer.look(a.p,aim(a.p));await new Promise(r=>setTimeout(r,176));
  }}finally{await p.keyboard.up('ArrowUp');if(fast)await p.keyboard.up('ShiftLeft');await steer.stop();}
  throw Error('Rock study walk did not end: '+JSON.stringify(q.p));
 }
 await walkTo(p=>thunderLocal(p.x,p.z).s> -516,p=>thunderTrackSeat(thunderLocal(p.x,p.z).s+22),true);
 await walkTo(p=>measure(p,slab)<13.5,()=>slab,false);
 const foot=q.p;assert(moved>141&&measure(foot,slab)<13.5);
 console.log(JSON.stringify({moved,stopMetres:measure(foot,slab),nearSlate:q.forms.thunderSlate}));
 await p.setViewportSize(view);
 const portrait=nativeSteering(p,{x:530,y:285,low:100,high:960}),pitch=Math.atan2(107.75-(foot.y+1.68),measure(foot,slab));
 await portrait.look(foot,slab,Math.round((foot.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const shot=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(shot.length>19000&&!errors.length);await writeFile(out+'/Thunderglass-Slate-Scatter-Native.jpg',shot);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:moved,shotMetresFromSpecimen:measure(foot,slab),nearbySlatePieces:q.forms.thunderSlate,cells:q.c,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
