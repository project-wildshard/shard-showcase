import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {frostQuayLocal,frostQuaySeat} from './frostglass-inlet-field.mjs';
import {FROST_SKIFF_COURSE,FROST_SKIFF_CROSSING} from './frostglass-inlet-skiff-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1024,height:590},helm={width:426,height:290},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,r:f.region,m:f.travelMode,boat:f.frostSkiff,landing:f.needleLanding,quays:f.frostQuays,cells:f.liveChunks,j:f.expeditions.completed};});
 await p.goto(url+'?entry=frostglass-skiff&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const before=await get();assert(before.r==='Frostglass Inlet'&&before.boat.canBoard&&!before.boat.aboard&&before.cells===121);
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.press('f');
 await p.waitForFunction(()=>window.frontierState().frostSkiff.aboard,{}, {timeout:110000});
 await p.setViewportSize(helm);await p.bringToFront();
 const keys=new Set();
 const set=async target=>{for(const key of [...keys])if(!target.includes(key)){await p.keyboard.up(key);keys.delete(key);}for(const key of target)if(!keys.has(key)){await p.keyboard.down(key);keys.add(key);}};
 let q,leg=1,lastM=0,report=0,refresh=Date.now(),lastAt=0;
 try{
  for(let t=Date.now()+950000;Date.now()<t;){
   q=await get();
   assert(q.r==='Frostglass Inlet'&&q.m==='skiff'&&q.boat.aboard&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));
   if(leg===FROST_SKIFF_COURSE.length-1&&q.boat.canMoor===1)break;
   const total=q.boat.passage.metres;
   if(total-lastAt>55||Date.now()-report>46000){console.log(JSON.stringify({leg,metres:total,speed:q.p.vesselSpeed,centre:q.boat.passage.centre,moor:q.boat.canMoor}));report=Date.now();lastAt=total;}
   const next=FROST_SKIFF_COURSE[leg],dx=next.x-q.p.x,dz=next.z-q.p.z,e=Math.hypot(dx,dz),y=Math.atan2(dx,dz);
   const a=Math.atan2(Math.sin(y-q.p.bearing),Math.cos(y-q.p.bearing)),turn=Math.abs(a)>.105,final=leg===FROST_SKIFF_COURSE.length-1;
   if(!final&&e<15){leg++;continue;}
   const target=[];
   if(turn)target.push(a>0?'ArrowRight':'ArrowLeft');
   if(Math.abs(a)<(e<16?.45:.70)&&(!final||e>4.9||q.p.vesselSpeed<.1))target.push('ArrowUp');
   if(e>48&&Math.abs(a)<.31)target.push('ShiftLeft');
   if(Date.now()-refresh>5000){if(total-lastM<.7)await set([]);lastM=total;refresh=Date.now();}
   await set(target);await new Promise(r=>setTimeout(r,240));
  }
 }finally{await set([]);}
 assert(q.boat.canMoor===1&&q.boat.passage.centre&&q.boat.passage.metres>460,JSON.stringify(q));
 const total=q.boat.passage.metres;
 await p.keyboard.press('f');
 await p.waitForFunction(flag=>{const f=window.frontierState();return f.travelMode==='walking'&&f.frostSkiff.port===1&&f.expeditions.completed.includes(flag);},FROST_SKIFF_CROSSING,{timeout:110000});
 let final=await get(),walk=0,underGate=0;
 console.log(JSON.stringify({skiffMetres:total,needleLandfall:true,y:final.p.y,cells:q.cells}));
 assert(final.quays?.physicalWood&&final.landing?.shoreHouses===2&&final.landing?.gateSpan>8&&final.landing?.plankToStoneTiles>300);
 const optic=nativeSteering(p,{x:207,y:150,low:32,high:389});
 const position=a=>frostQuayLocal(1,a.x,a.z),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 async function walkTo(goal){
  await optic.look(final.p,frostQuaySeat(1,goal,0));
  await p.keyboard.down('ArrowUp');
  try{for(let until=Date.now()+230000;Date.now()<until;){
   const a=await get(),loc=position(a.p);walk+=dist(a.p,final.p);
   assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.cells===121&&Math.abs(loc.w)<3.6&&!errors.length,JSON.stringify({a,loc,errors}));
   if(loc.u< -7.1&&loc.u> -9.2)underGate++;
   final=a;if(loc.u<=goal)return;
   await optic.look(a.p,frostQuaySeat(1,Math.max(goal-.25,loc.u-8),0));await new Promise(r=>setTimeout(r,145));
  }}finally{await p.keyboard.up('ArrowUp');await optic.stop();}
  throw Error('The Needle apron was not reached');
 }
 await walkTo(11.5);
 const photographed=final.p;
 const viewAim=frostQuaySeat(1,-9.8,0);

 await p.setViewportSize(view);
 const viewOptic=nativeSteering(p,{x:500,y:286,low:90,high:951});
 await viewOptic.look(final.p,viewAim,Math.round((final.p.pitch-Math.atan2(14-final.p.y-1.7,dist(final.p,viewAim)))/.004));await viewOptic.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(jpg.length>19000&&!errors.length);
 await writeFile(out+'/Frostglass-Weathered-Planks-To-Needle-Gate.jpg',jpg);
 await p.setViewportSize(helm);
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='fast';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await walkTo(-12.7);
 assert(walk>54&&underGate>0);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeSkiffMetres:total,needleLandfall:true,walkableArrival:true,walkMetres:walk,physicalWood:final.quays?.physicalWood,underGateSamples:underGate,photographed,landing:final.landing,cells:q.cells,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
