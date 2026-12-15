import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {STAVEHAVEN,staveTraceAt,staveTracePoint} from './nacre-stavehaven-field.mjs';
import {nacreSeat,nacreLocal} from './nacre-sound-field.mjs';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:910,height:526}}),errors=[],look=nativeSteering(p,{x:451,y:247,low:73,high:830});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,v:s.staveFishery,k:s.weather,light:s.outerNacreLight};});
 const snap=async name=>{
  const a=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.967).split(',')[1]),'base64');
  assert(a.length>20000);await writeFile(out+'/'+name+'.jpg',a);
 };
 await p.goto(url+'?entry=nacre-stavehaven&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const a=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...a);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();assert(first.r==='Nacre Sound'&&first.c===121&&first.v?.buildings===4&&first.k==='outer-nacre'&&first.light>.88);
 let cur=first,metres=0,along=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+300000;Date.now()<t;){
   const x=await get(),local=nacreLocal(x.p.x,x.p.z),near=staveTraceAt(local.s,local.v);
   assert(x.r===first.r&&x.m==='walking'&&x.c===121&&x.v.buildings===4&&near?.dist<9&&!errors.length);
   metres+=Math.hypot(x.p.x-cur.p.x,x.p.z-cur.p.z);cur=x;along=near.along;
   if(along>49)break;
   const pt=staveTracePoint(along+10);
   await look.look(x.p,nacreSeat(pt.s,pt.v));await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await look.stop();}
 assert(along>49&&metres>45);
 const aim=nacreSeat(STAVEHAVEN.s-169,STAVEHAVEN.v+174);
 await look.look(cur.p,aim,Math.round((cur.p.pitch+.017)/.004));await look.stop();
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await snap('Stavehaven-West-Light-Native');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({walkingMetres:metres,along,fishery:cur.v,weather:cur.k,localLight:cur.light,cells:cur.c,errors},null,2)+'\n');
}finally{await b.close();}
