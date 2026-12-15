import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {frostQuayLocal,frostQuaySeat} from './frostglass-inlet-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1110,height:644},helm={width:408,height:296},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const a=window.frontierState();return {p:a.player,r:a.region,m:a.travelMode,c:a.liveChunks,l:a.needleLanding};});
 await p.goto(url+'?entry=frostglass-needle-climb&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const q=e.getBoundingClientRect();return[q.x+q.width*.5,q.y+q.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 const steer=nativeSteering(p,{x:200,y:150,low:40,high:366});
 let q=await get(),walk=0,pass=0;const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),at=p=>frostQuayLocal(1,p.x,p.z);
 assert(q.r==='Frostglass Inlet'&&q.l?.workingFronts&&q.l?.baskets===12&&q.l?.porchLights===2&&at(q.p).u< -11);
 async function go(target){
  const ahead=at(q.p).u<target?1:-1;await steer.look(q.p,frostQuaySeat(1,target,0));
  await p.keyboard.down('ArrowUp');
  try{for(let end=Date.now()+220000;Date.now()<end;){
   const b=await get(),c=at(b.p);walk+=dist(b.p,q.p);q=b;
   assert(q.r==='Frostglass Inlet'&&q.m==='walking'&&q.c===121&&Math.abs(c.w)<4.7&&!errors.length,JSON.stringify({q,c,errors}));
   if(c.u>-9.15&&c.u< -7.17)pass++;
   if((c.u-target)*ahead>=-.16)return;
   await steer.look(q.p,frostQuaySeat(1,c.u+ahead*7.8,0));await new Promise(r=>setTimeout(r,143));
  }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
  throw Error('Needle Wharf walk did not pass '+JSON.stringify(q));
 }
 await go(19.1);
 await p.setViewportSize(view);
 const target=frostQuaySeat(1,-11.9,0),optic=nativeSteering(p,{x:550,y:305,low:90,high:1020});
 const tilt=Math.atan2(15.4-(q.p.y+1.72),dist(q.p,target));
 await optic.look(q.p,target,Math.round((q.p.pitch-tilt)/.004));await optic.stop();
 await p.evaluate(()=>{const e=document.querySelector('#graphics-quality');e.value='high';e.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const img=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(img.length>26000&&!errors.length);
 await writeFile(out+'/Frostglass-Needle-Working-Wharf.jpg',img);
 await p.setViewportSize(helm);
 await p.evaluate(()=>{const e=document.querySelector('#graphics-quality');e.value='fast';e.dispatchEvent(new Event('change',{bubbles:true}));});
 await go(-12.0);
 assert(walk>58&&pass>4&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,underGateSamples:pass,landing:q.l,cells:q.c,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
