import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {OPAL_LANDMARK} from './opal-terraces.mjs';
import {groundAtWalk,TILE} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:545,height:307}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>{const q=window.frontierState();return {actor:q.player,motion:q.travelMode,wind:q.crosswind,atlas:q.atlas,region:q.region,live:q.liveChunks,active:q.active,swap:q.streaming,identity:window.opalVoyageContinuity};});
 const wait=async(check,limit=170000,monitor=()=>{})=>{
  let a;
  for(let end=Date.now()+limit;Date.now()<end;){
   a=await state();assert(!errors.length&&a.live===121,JSON.stringify({errors,live:a.live}));
   monitor(a);if(check(a))return a;await new Promise(r=>setTimeout(r,280));
  }
  throw Error(JSON.stringify({a,errors}));
 };
 await p.goto(url+'?entry=kestrel-east-road&graphics=fast',{waitUntil:'commit',timeout:100000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const nonce=await p.evaluate(()=>window.opalVoyageContinuity=crypto.randomUUID());
 const begin=await state(),range=a=>Math.hypot(a.x-OPAL_LANDMARK.x,a.z-OPAL_LANDMARK.z),dist=range(begin.actor);
 assert(begin.region==='Kestrel Gates'&&dist>14300&&dist<14700);
 const spot=await p.locator('#walk').evaluate(x=>{const r=x.getBoundingClientRect();return [r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...spot);await wait(x=>x.active);
 await p.keyboard.press('m');await wait(x=>x.atlas.open&&x.atlas.ready,190000);
 console.log('Native Atlas map rendered; choosing Opal Terraces');
 const marker=p.locator('button[data-landmark="opal-terraces"]');
 await marker.scrollIntoViewIfNeeded({timeout:90000});await marker.click({timeout:90000,force:true});
 await wait(x=>!x.atlas.open&&x.atlas.target?.id===OPAL_LANDMARK.id);
 await p.keyboard.press('g');await wait(x=>x.motion==='survey sail');
 await p.keyboard.press('b');await wait(x=>['engaged','climbing','cruising'].includes(x.wind.mode));
 const seen=new Set();let previous=begin.actor,covered=0,high=previous.y,lastLog=0,maxSample=0;
 const arrival=await wait(a=>a.wind.mode==='arrival',2850000,a=>{
  assert(a.motion==='survey sail'&&a.wind.mode!=='blocked'&&a.identity===nonce,JSON.stringify(a.wind));
  const w=a.actor,step=Math.hypot(w.x-previous.x,w.z-previous.z);assert(step<995,'Continuous player samples jumped');
  previous=w;maxSample=Math.max(maxSample,step);covered+=step;high=Math.max(high,w.y);seen.add(Math.floor(w.x/TILE)+':'+Math.floor(w.z/TILE));
  if(covered-lastLog>1500){lastLog=covered;console.log(JSON.stringify({covered,remaining:range(w),centres:seen.size}));}
 });
 const approach=range(arrival.actor);assert(approach<55&&covered>14300&&seen.size>49&&high>300,JSON.stringify({covered,approach,centres:seen.size,high}));
 await writeFile(out+'/flight-only.json',JSON.stringify({nativeAirMetres:covered,approach,centres:seen.size,high,maxSample,errors},null,2)+'\n');
 await p.evaluate(()=>{
  const canvas=document.querySelector('canvas'),chunks=[],rec=new MediaRecorder(canvas.captureStream(13),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1700000});
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  window.finishOpalDescent=()=>new Promise(resolve=>{
   rec.onstop=()=>{const f=new FileReader();f.onloadend=()=>resolve(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(chunks,{type:rec.mimeType}));};
   rec.stop();
  });
  rec.start(700);
 });
 await p.keyboard.down('c');
 try{await wait(a=>a.actor.y-groundAtWalk(a.actor.x,a.actor.z)<3.4,400000);}
 finally{await p.keyboard.up('c');}
 await p.keyboard.press('g');
 const ground=await wait(a=>a.motion==='walking'&&a.region==='Opal Terraces'&&Math.abs(a.actor.y-groundAtWalk(a.actor.x,a.actor.z))<1.6);
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');let foot;
 try{foot=await wait(a=>a.motion==='walking'&&Math.hypot(a.actor.x-ground.actor.x,a.actor.z-ground.actor.z)>11.1);}
 finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 const vid=Buffer.from(await p.evaluate(()=>window.finishOpalDescent()),'base64');
 assert(vid.length>8000&&foot.identity===nonce);
 const img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);
 await writeFile(out+'/Opal-Landing-and-First-Steps.webm',vid);
 if(img.length>10000)await writeFile(out+'/Opal-Landfall-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeAirMetres:covered,landedIn:ground.region,groundWalked:Math.hypot(foot.actor.x-ground.actor.x,foot.actor.z-ground.actor.z),liveChunks:foot.live,centres:seen.size,high,maxSample,oneSession:true,errors},null,2)+'\n');
}finally{await b.close();}
