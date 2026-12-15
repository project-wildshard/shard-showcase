import {nativeSteering} from './frontier-native-pointer.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {morrowSpanSeat,morrowSpanLocal,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import {fallbankAt,fallbankLocal,MORROW_FALLBANK_LENGTH} from './morrowpine-fallbank-field.mjs';
import {headwaterTrailAt,headwaterTrailLocal,HEADWATER_TRAIL_LENGTH} from './morrowpine-headwater-trail-field.mjs';
import {TARN_SURVEYOR,tarnSurveySeat,tarnSurveyLocal} from './morrowpine-surveyor-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:830,height:466}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,r:f.region,mode:f.travelMode,trail:f.watershedJourney,survey:f.tarnSurveyor,cells:f.liveChunks,active:f.active,journal:f.expeditions};});
 const steer=nativeSteering(p,{x:222,y:137,low:62,high:396});
 const photo=async name=>{const q=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');assert(q.length>13500);await writeFile(out+'/'+name,q);};
 await p.goto(url+'?entry=morrowpine-rainsong-bridge&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const point=await p.locator('#walk').evaluate(e=>{const b=e.getBoundingClientRect();return[b.x+b.width*.5,b.y+b.height*.5]});
 await p.mouse.click(...point);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize({width:455,height:269});
 await p.waitForFunction(()=>document.querySelector('canvas').width<265,{},{timeout:85000});
 let q=await get(),phase=-1,targetEta=false,lastReport=-160,maxSpan=0,reportClock=0,dialAisle=false;
 let prev=q.p;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let till=Date.now()+3060000;Date.now()<till;){
   q=await get();assert(q.r==='Morrowpine Basin'&&q.mode==='walking'&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));
   const sampleSpan=Math.hypot(q.p.x-prev.x,q.p.z-prev.z);
   maxSpan=Math.max(maxSpan,sampleSpan);prev=q.p;
   if(q.trail.phase!==phase||q.trail.metres-lastReport>=(phase===5?6:130)||Date.now()-reportClock>90000){
    phase=q.trail.phase;lastReport=q.trail.metres;reportClock=Date.now();
    console.log(JSON.stringify({phase,metres:q.trail.metres,x:q.p.x,z:q.p.z,next:q.trail.next,maxSampleSpan:maxSpan}));
   }
   if(q.survey?.canRecord&&phase===5)break;
   let destination;
   if(phase<3){const a=morrowSpanLocal(q.p.x,q.p.z);destination=morrowSpanSeat(Math.min(morrowSpanLength+11,a.s+19));}
   else if(phase===3){const a=fallbankLocal(q.p.x,q.p.z);destination=fallbankAt(!a||a.offset>14?1:Math.min(MORROW_FALLBANK_LENGTH,a.along+17));}
   else if(phase===4){const a=headwaterTrailLocal(q.p.x,q.p.z);destination=headwaterTrailAt(!a||a.offset>14?1:Math.min(HEADWATER_TRAIL_LENGTH,a.along+18));}
   else{
    const local=tarnSurveyLocal(q.p.x,q.p.z);
    if(Math.abs(local.u)<1.65&&local.v>3.1&&local.v<8.7)dialAisle=true;
    destination=dialAisle?TARN_SURVEYOR:tarnSurveySeat(0,5.6);
    if(!targetEta){targetEta=true;await p.keyboard.up('ShiftLeft');}
   }
   await steer.look(q.p,destination);await new Promise(r=>setTimeout(r,175));
  }
 }finally{await steer.stop();await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(q.trail.phase===5&&q.trail.metres>2050&&q.survey?.canRecord);
 await p.keyboard.press('e');
 await p.waitForFunction(()=>{const f=window.frontierState();return f.watershedJourney.finished&&f.expeditions.completed.includes('morrowpine-watershed-journey');},{},{timeout:95000});
 const last=await get();assert(last.trail.finished&&last.survey.recorded&&!errors.length);
 await p.setViewportSize({width:830,height:466});
 await p.waitForFunction(()=>document.querySelector('canvas').width>450,{},{timeout:85000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await photo('Morrowpine-Complete-Watershed-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({physicalMetres:last.trail.metres,journeyFinished:true,cells:last.cells,phases:6,recorded:last.survey.recorded,maxObservedKeyboardSampleMetres:maxSpan,errors},null,2)+'\n');
}finally{await b.close();}
