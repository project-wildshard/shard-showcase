import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:896,height:518},helm={width:426,height:290},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,r:f.region,m:f.travelMode,boat:f.frostSkiff,cells:f.liveChunks,wall:f.harborSeawalls,harbor:f.lowerHarbor,nets:f.harborNetRacks,loading:f.harborLoading,mirror:f.waterMirror,hullMask:f.frostHullMaskActive,tide:f.frostHarborReady};});
 await p.goto(url+'?entry=frostglass-skiff&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const before=await get();assert(before.r==='Frostglass Inlet'&&before.boat.canBoard&&!before.boat.aboard&&before.cells===121);
 await p.locator('#walk').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.press('f');
 await p.waitForFunction(()=>window.frontierState().frostSkiff.aboard,{}, {timeout:110000});
 await p.setViewportSize(helm);await p.bringToFront();
 const keys=new Set();
 const set=async target=>{for(const key of [...keys])if(!target.includes(key)){await p.keyboard.up(key);keys.delete(key);}for(const key of target)if(!keys.has(key)){await p.keyboard.down(key);keys.add(key);}};
 const course=[frostglassSeat(535,-597),frostglassSeat(518,-619)];
 let q,leg=0,lastM=0,report=0,refresh=Date.now(),lastAt=0,departed=Date.now();
 try{
  for(let t=Date.now()+950000;Date.now()<t;){
   q=await get();
   assert(q.r==='Frostglass Inlet'&&q.m==='skiff'&&q.boat.aboard&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));
   assert(q.wall?.foundationSections===5&&q.wall?.saltDrains>=12&&q.wall?.buttresses>=4&&q.wall?.coping>=135&&q.harbor?.houses===8&&q.harbor?.roofFlues===5&&q.harbor?.smokeDraws===1&&q.harbor?.serviceGalleries===7&&q.harbor?.serviceOpenings===28&&q.nets?.frames===4&&q.nets?.floats===26&&q.loading?.stagingBays===6);
   const total=q.boat.passage.metres;
   if(total-lastAt>55||Date.now()-report>46000){console.log(JSON.stringify({leg,metres:total,speed:q.p.vesselSpeed,bearing:q.p.bearing,centre:q.boat.passage.centre,moor:q.boat.canMoor}));report=Date.now();lastAt=total;}
   // Leave the pier end on the dock's heading before turning alongshore.
   // A hard pivot from rest can keep the stern in the pier collision box.
   if(total<15){
    await set(['ArrowUp']);
    assert(Date.now()-departed<235000,'Could not clear the dock on its departure course');
    await new Promise(r=>setTimeout(r,185));continue;
   }
   const next=course[leg],dx=next.x-q.p.x,dz=next.z-q.p.z,e=Math.hypot(dx,dz),y=Math.atan2(dx,dz);
   const a=Math.atan2(Math.sin(y-q.p.bearing),Math.cos(y-q.p.bearing)),turn=Math.abs(a)>.105,final=leg===course.length-1;
   if(e<13){if(final)break;leg++;continue;}
   const target=[];
   if(turn)target.push(a>0?'ArrowRight':'ArrowLeft');
   if(Math.abs(a)<(e<16?.45:.70)&&(!final||e>4.9||q.p.vesselSpeed<.1))target.push('ArrowUp');
   if(e>48&&Math.abs(a)<.31)target.push('ShiftLeft');
   if(Date.now()-refresh>5000){if(total-lastM<.7)await set([]);lastM=total;refresh=Date.now();}
   await set(target);await new Promise(r=>setTimeout(r,240));
  }
 }finally{await set([]);}
 const total=q.boat.passage.metres;
 console.log(JSON.stringify({phase:'viewpoint',nativeSkiffMetres:total}));
 assert(total>130&&leg===1,JSON.stringify({q,total,leg}));
 await p.setViewportSize(view);
 const aim=frostglassSeat(443,-709),optic=nativeSteering(p,{x:441,y:254,low:72,high:818});
 const pitch=Math.atan2(19-(q.p.y+1.72),Math.hypot(aim.x-q.p.x,aim.z-q.p.z));
 await optic.look(q.p,aim,Math.round((q.p.pitch-pitch)/.004));await optic.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 console.log(JSON.stringify({phase:'high-setting'}));
 await p.waitForFunction(()=>{const q=window.frontierState();return q.waterMirror.active&&q.waterMirror.passes>0&&q.frostHullMaskActive&&q.frostHarborReady;},{},{timeout:55000});
 const mirrored=await get();
 console.log(JSON.stringify({phase:'mirror-ready',mirror:mirrored.mirror}));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(jpg.length>19000&&!errors.length);
 await writeFile(out+'/Frostglass-Skiff-Dry-Deck.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeSkiffMetres:total,seawalls:q.wall,harbor:q.harbor,nets:q.nets,loading:q.loading,cells:q.cells,mirror:mirrored.mirror,hullMask:mirrored.hullMask,soundings:mirrored.tide,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
