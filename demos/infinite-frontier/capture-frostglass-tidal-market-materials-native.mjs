import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {frostglassSeat,frostglassLocal} from './frostglass-inlet-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try {
 const view={width:1140,height:654},helm={width:413,height:296},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,market:s.coldwaterTidalMarket,mirror:s.waterMirror};});
 await p.goto(url+'?entry=frostglass-tidal-market&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let q=await get(),walk=0,samples=0;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),steer=nativeSteering(p,{x:205,y:161,low:43,high:371});
 assert(q.r==='Frostglass Inlet'&&q.market?.stalls===3&&q.market?.surface?.normal===true&&q.c===121);
 await p.keyboard.down('ArrowUp');
 try{for(let until=Date.now()+320000;Date.now()<until;){
  const a=await get(),l=frostglassLocal(a.p.x,a.p.z);walk+=dist(q.p,a.p);q=a;
  assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.c===121&&Math.abs(l.s-620)<4.0&&!errors.length,JSON.stringify({a,l,errors}));
  if(l.v> -685&&Math.abs(q.p.y-10.36)<.05)samples++;
  if(l.v> -667.9)break;
  await steer.look(q.p,frostglassSeat(620,Math.min(-660,l.v+8.0)));await new Promise(r=>setTimeout(r,125));
 }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
 assert(walk>22&&samples>17);console.log(JSON.stringify({walk,samples,market:q.market}));
 await p.setViewportSize(view);
 const aim=frostglassSeat(593,-644),portrait=nativeSteering(p,{x:546,y:283,low:100,high:1030});
 await portrait.look(q.p,aim,Math.round((q.p.pitch-Math.atan2(3.1,dist(q.p,aim)))/.004));await portrait.stop();
 await p.evaluate(()=>{const e=document.querySelector('#graphics-quality');e.value='high';e.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>{const f=window.frontierState();return f.graphics.mode==='high'&&f.waterMirror.active;},{},{timeout:145000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.974).split(',')[1]),'base64');
 assert(jpg.length>23000&&!errors.length);
 await writeFile(out+'/Frostglass-Tidal-Market-Materials-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,deckSamples:samples,cells:q.c,market:q.market,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
