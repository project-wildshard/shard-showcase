import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {emberLocal,gypsumRouteSeat,gypsumSouth,gypsumNorth,chalkReachSeat} from './emberbraid-fan-field.mjs';
const [url,out,kind]=process.argv.slice(2);const north=kind==='north';await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1058,height:620},helm={width:412,height:290},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active};});
 await p.goto(url+'?entry='+(north?'emberbraid-gypsum-north-review':'emberbraid-gypsum-saddle')+'&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);
 const first=await get();assert(first.r==='Emberbraid Fan'&&first.m==='walking'&&first.c===121);
 let walked=0,last=first,minHeight=Infinity,maxHeight=0,maxStep=0,next=500,far=0;
 const getTarget=s=>s<=gypsumNorth?gypsumRouteSeat(s):chalkReachSeat(s);
 async function hike(to){
  const steer=nativeSteering(p,{x:205,y:159,low:41,high:371});
  await p.bringToFront();
  await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
  let mark=Date.now()+10000,stall=Date.now()+3000,start=await get();
  try{
   for(let t=Date.now()+2100000;Date.now()<t;){
    const q=await get(),local=emberLocal(q.p.x,q.p.z),path=getTarget(local.s);
    assert(q.m==='walking'&&q.c===121&&q.r===first.r&&!errors.length,JSON.stringify({q,errors}));
    const d=Math.hypot(last.p.x-q.p.x,last.p.z-q.p.z);assert(d<150);
    walked+=d;maxStep=Math.max(d,maxStep);last=q;minHeight=Math.min(minHeight,q.p.y);maxHeight=Math.max(maxHeight,q.p.y);
    const miss=Math.hypot(path.x-q.p.x,path.z-q.p.z);far=Math.max(far,miss);
    assert(miss<23,JSON.stringify({local,walked,miss,q}));
    if(walked>=next){console.log(JSON.stringify({walked,local,height:q.p.y,miss}));next+=500;}
    if(local.s>=to)return;
    if(Date.now()>mark){console.log(JSON.stringify({phase:'walk',s:local.s,v:local.v,walked,y:q.p.y,yaw:q.p.yaw}));mark=Date.now()+10000;}
    if(Date.now()>stall){if(Math.hypot(q.p.x-start.p.x,q.p.z-start.p.z)<1){await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');} start=q;stall=Date.now()+3000;}
    await steer.look(q.p,getTarget(local.s+(miss>6?12:25)));
    await new Promise(r=>setTimeout(r,177));
   }
   assert.fail('did not reach the end of the Gypsum Saddle route');
  }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');await steer.stop();}
 }
 async function shot(name,s,y){
  const q=(await get()).p,target=getTarget(s),pitch=Math.atan2(y-q.y,Math.hypot(target.x-q.x,target.z-q.z));
  await p.setViewportSize(view);
  const portrait=nativeSteering(p,{x:523,y:290,low:97,high:953});
  await portrait.look(q,target,Math.round((q.pitch-pitch)/.004));await portrait.stop();
  await p.selectOption('#graphics-quality','high');
  await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:85000});
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const bytes=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(bytes.length>19000&&!errors.length);await writeFile(out+'/'+name,bytes);
  await p.setViewportSize(helm);await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='fast';x.dispatchEvent(new Event('change',{bubbles:true}));});
  await p.waitForFunction(()=>window.frontierState().graphics.mode==='fast',{}, {timeout:85000});
 }
 if(!north){await hike(6840);await shot('Emberbraid-Gypsum-Saddle-Native.jpg',7280,90);}
 await hike(gypsumNorth+64);
 assert(walked>(north?1300:4740)&&minHeight>(north?90:73)&&maxHeight>(north?107:127)&&emberLocal(last.p.x,last.p.z).s>gypsumNorth);
 await shot('Emberbraid-Gypsum-Saddle-Chalk-Arrival-Native.jpg',9248,113.4);
 await writeFile(out+(north?'/north-receipt.json':'/receipt.json'),JSON.stringify({nativeFootMetres:walked,largestSample:maxStep,maxOffPath:far,walkedRimToChalk:!north,startedAtRouteS:emberLocal(first.p.x,first.p.z).s,endedAtRouteS:emberLocal(last.p.x,last.p.z).s,
   minHeight,maxHeight,cells:last.c,errors},null,2)+'\n');
}finally{await b.close();}
