import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {groundAtWalk} from './world.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {coldwaterAt,coldwaterStep,COLDWATER_METRES,frostglassLocal,frostglassSeat,frostQuayLocal,frostQuaySeat,frostQuayBend,frostQuayDeck,frostQuayHalfWidth} from './frostglass-inlet-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:928,height:526},helm={width:415,height:302},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,quays:s.frostQuays,mirror:s.waterMirror,tide:s.frostHarborReady};});
 await p.goto(url+'?entry=frostglass-cross-quay&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 const move=a=>a?p.keyboard.down('ArrowUp'):p.keyboard.up('ArrowUp');
 let q=await get(),walk=0,readings=0,arrived=false,lastAt=Date.now(),base=q,lastReport=0;
 assert(q.r==='Frostglass Inlet'&&q.quays?.quays===2&&q.c===121);
 const steer=nativeSteering(p,{x:207,y:164,low:42,high:370}),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 await move(true);
 try{for(let t=Date.now()+520000;Date.now()<t;){
  const a=await get(),l=frostQuayLocal(0,a.p.x,a.p.z),s=frostglassLocal(a.p.x,a.p.z),k=coldwaterAt(s.s,s.v);
  walk+=dist(q.p,a.p);q=a;
  assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.c===121&&!errors.length,JSON.stringify({a,l,errors}));
  if(l.u>14&&l.u<48){
   const deck=frostQuayDeck(0,l.u),terrain=groundAtWalk(a.p.x,a.p.z);
   assert(Math.abs(l.w)<frostQuayHalfWidth(0,l.u)+.05&&Math.abs(a.p.y-Math.max(terrain,deck))<.13,JSON.stringify({l,terrain,deck,h:a.p.y}));
   if(l.u>24&&terrain<deck-.30)readings++;
  }
  if(Math.floor(walk/12)>lastReport){lastReport=Math.floor(walk/12);console.log(JSON.stringify({walk,quay:l,y:a.p.y}));}
  if(l.u>43){arrived=true;break;}
  const u=Math.min(48,Math.max(4,l.u+10.5));
  const aim=l.u< -5&&k&&k.arc<COLDWATER_METRES-14?coldwaterStep(k.arc+8.5):frostQuaySeat(0,u,frostQuayBend(0,u));
  await steer.look(a.p,aim);await new Promise(r=>setTimeout(r,175));
  if(Date.now()-lastAt>4500){if(dist(base.p,a.p)<.5){await move(false);await move(true);}lastAt=Date.now();base=a;}
 }}finally{await move(false);await steer.stop();}
 const p0=q.p;
 assert(arrived&&readings>12&&walk>55);
 console.log(JSON.stringify({nativeFootMetres:walk,deckReadings:readings,quays:q.quays}));
 await p.setViewportSize(view);
 const target=frostglassSeat(1035,-931),portrait=nativeSteering(p,{x:463,y:260,low:65,high:868});
 const pitch=Math.atan2(42-(p0.y+1.72),dist(p0,target));
 await portrait.look(p0,target,Math.round((p0.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 console.log('high');await p.waitForFunction(()=>{const s=window.frontierState();return s.frostHarborReady&&s.waterMirror.active;},{},{timeout:110000});
 const angle=await get();console.log('mirror ready',angle.mirror);
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.972).split(',')[1]),'base64');
 assert(jpg.length>19000&&!errors.length);await writeFile(out+'/Frostglass-East-Headlands-From-Coldwater-Quay.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,steppedOntoColdwaterQuay:arrived,deckReadings:readings,quays:q.quays,cells:q.c,mirror:angle.mirror,soundings:angle.tide,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
