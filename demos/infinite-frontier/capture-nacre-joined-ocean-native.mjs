import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {STAVEHAVEN} from './nacre-stavehaven-field.mjs';
import {nacreSeat} from './nacre-sound-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1000,height:580},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const x=window.frontierState();return {p:x.player,r:x.region,m:x.travelMode,cells:x.liveChunks,ribs:x.staveStrata?.ribs,horizon:x.horizon};});
 await p.goto(url+'?entry=nacre-stavehaven&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();assert(first.r==='Nacre Sound'&&first.ribs>15&&!errors.length);
 await p.keyboard.press('g');await p.waitForFunction(()=>window.frontierState().travelMode==='survey sail',{}, {timeout:85000});
 const steer=nativeSteering(p,{x:473,y:238,low:80,high:865});
 const offshore=nacreSeat(STAVEHAVEN.s-635,STAVEHAVEN.v+114);
 await steer.look(first.p,offshore);await steer.stop();
 await p.keyboard.down('Space');
 await p.waitForFunction(()=>window.frontierState().player.y>251,{}, {timeout:140000});
 await p.keyboard.up('Space');
 await p.keyboard.down('ArrowUp');await p.keyboard.down('ShiftLeft');
 try{for(let t=Date.now()+240000;Date.now()<t;){
  const q=await get();assert(q.r===first.r&&q.m==='survey sail'&&q.cells===121&&q.ribs===first.ribs&&!errors.length);
  if(Math.hypot(q.p.x-offshore.x,q.p.z-offshore.z)<55)break;
  await steer.look(q.p,offshore);await new Promise(r=>setTimeout(r,190));
 }}finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');await steer.stop();}
 const q=await get(),point=nacreSeat(STAVEHAVEN.s+30,STAVEHAVEN.v+20);
 const flew=Math.hypot(q.p.x-first.p.x,q.p.z-first.p.z);
 assert(flew>400&&q.p.y>238&&Math.hypot(q.p.x-offshore.x,q.p.z-offshore.z)<70);
 const pitch=Math.atan2(55-q.p.y,Math.hypot(q.p.x-point.x,q.p.z-point.z));
 await steer.look(q.p,point,Math.round((q.p.pitch-pitch)/.004));await steer.stop();
 await p.evaluate(()=>{const mode=document.querySelector('#graphics-quality');mode.value='high';mode.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:85000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const image=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.971).split(',')[1]),'base64');
 const final=await get();assert(image.length>19000&&!errors.length&&final.horizon.nacreDetail&&final.horizon.triangles>12000);await writeFile(out+'/Stavehaven-Joined-Ocean-Native.jpg',image);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFlightMetres:flew,altitude:q.p.y,ribs:q.ribs,cells:q.cells,trueBedHorizon:final.horizon.nacreDetail,horizonTriangles:final.horizon.triangles,errors},null,2)+'\n');
}finally{await b.close();}
