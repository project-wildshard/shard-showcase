import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {rustLocal,rustDeck} from './emberbraid-rustspan-field.mjs';
import {emberLocal,emberAxis,emberSeat,emberQuarryAt,emberQuarryAtDistance,EMBER_QUARRY_LENGTH} from './emberbraid-fan-field.mjs';
import {EMBER_QUARRY_TRAVERSED} from './emberbraid-quarry-expedition.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1016,height:586},helm={width:458,height:308},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,journey:s.emberQuarryJourney,relief:s.horizon,j:s.expeditions.completed};});
 await p.goto(url+'?entry=emberbraid-quarry-scout&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const x=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...x);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);
 const steer=nativeSteering(p,{x:229,y:174,low:45,high:414}),first=await get();
 assert(first.r==='Emberbraid Fan'&&first.m==='walking'&&first.journey.stage===0);
 let q=first,walked=0,step=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{for(let t=Date.now()+300000;Date.now()<t;){
  const a=await get(),f=emberLocal(a.p.x,a.p.z),h=emberQuarryAt(f.s,f.v);
  walked+=Math.hypot(a.p.x-q.p.x,a.p.z-q.p.z);q=a;
  assert(q.m==='walking'&&q.c===121&&h?.dist<12&&!errors.length);
  step=h.along;
  if(step>EMBER_QUARRY_LENGTH-7)break;
  await steer.look(q.p,emberQuarryAtDistance(h.along+13));await new Promise(r=>setTimeout(r,176));
 }}finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 assert(walked>96&&q.p.y>201&&step>EMBER_QUARRY_LENGTH-7&&!q.j.includes(EMBER_QUARRY_TRAVERSED));
 const terminal=q.p;
 // The near ridge hides the river at eye height. Validate the journey on
 // foot first, then use the actual sail to lift for the full-zone frame.
 await p.keyboard.press('g');
 await p.waitForFunction(()=>window.frontierState().travelMode==='survey sail',{}, {timeout:100000});
 await p.keyboard.down('Space');
 try{await p.waitForFunction(()=>window.frontierState().player.y>315,{}, {timeout:170000});}
 finally{await p.keyboard.up('Space');}
 const airborne=await get();
 assert(airborne.m==='survey sail'&&airborne.relief.emberAnalyticChannels&&airborne.relief.emberNearAnalyticChannels&&airborne.p.y>315&&Math.hypot(airborne.p.x-terminal.x,airborne.p.z-terminal.z)<1.5);
 await p.setViewportSize(view);

 const portrait=nativeSteering(p,{x:502,y:270,low:83,high:934});
 const viewPoint=emberSeat(-657,emberAxis(-657)+41),pitch=Math.atan2(30-airborne.p.y,Math.hypot(viewPoint.x-airborne.p.x,viewPoint.z-airborne.p.z));
 await portrait.look(airborne.p,viewPoint,Math.round((airborne.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>17000&&!errors.length);await writeFile(out+'/Emberbraid-Exact-Channel-Seams-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walked,heightGained:q.p.y-first.p.y,finishedAt:q.p.y,realSurveyAltitude:airborne.p.y,analyticChannels:airborne.relief.emberAnalyticChannels,nearHorizonUsesAnalyticCut:airborne.relief.emberNearAnalyticChannels,horizonTriangles:airborne.relief.triangles,cells:q.c,errors},null,2)+'\n');
}finally{await b.close();}
