import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {frostglassLocal,frostglassSeat,frostAxis,coldwaterAt,coldwaterStep,COLDWATER_METRES} from './frostglass-inlet-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1108,height:634},helm={width:417,height:302},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,active:s.active};});
 await p.goto(url+'?entry=frostglass-coldwater-slip&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 const start=await get(),steer=nativeSteering(p,{x:207,y:163,low:43,high:371});
 assert(start.r==='Frostglass Inlet'&&start.c===121&&start.p.y>47);
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),key=async on=>{
  if(on){await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');}
  else {await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 };
 let q=start,distance=0,next=200,lastAt=Date.now(),check=start,progress=0,off=0,had=[];
 await key(true);
 try{for(let t=Date.now()+1600000;Date.now()<t;){
  const a=await get(),l=frostglassLocal(a.p.x,a.p.z),path=coldwaterAt(l.s,l.v);
  const step=dist(q.p,a.p);distance+=step;q=a;
  assert(path&&path.d<22&&a.r==='Frostglass Inlet'&&a.m==='walking'&&a.c===121&&step<140&&!errors.length,JSON.stringify({a,path,distance,errors}));
  off=Math.max(off,path.d);progress=path.arc;had.push(Math.round(a.p.y));
  if(distance>next){next+=200;console.log(JSON.stringify({distance,along:progress,height:q.p.y}));}
  if(progress>COLDWATER_METRES-11)break;
  if(Date.now()-lastAt>4500){if(dist(a.p,check.p)<1){await key(false);await key(true);}check=a;lastAt=Date.now();}
  await steer.look(a.p,coldwaterStep(progress+(path.d>5?10:22)));
  await new Promise(r=>setTimeout(r,172));
 }}finally{await key(false);await steer.stop();}
 const decline=start.p.y-q.p.y;
 assert(progress>COLDWATER_METRES-11&&distance>547&&decline>37&&q.p.y<11&&new Set(had).size>21);
 console.log(JSON.stringify({nativeFootMetres:distance,decline,progress,maxOffTrail:off}));
 await p.setViewportSize(view);
 const aim=frostglassSeat(50,frostAxis(50)+126),portrait=nativeSteering(p,{x:541,y:291,low:96,high:1012}),pitch=Math.atan2(59-q.p.y,dist(q.p,aim));
 await portrait.look(q.p,aim,Math.round((q.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>19000&&!errors.length);await writeFile(out+'/Frostglass-Coldwater-Slip-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:distance,measuredElevationLoss:decline,progress,finishedAt:q.p.y,continuousFootpath:true,maxOffTrailMetres:off,cells:q.c,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
