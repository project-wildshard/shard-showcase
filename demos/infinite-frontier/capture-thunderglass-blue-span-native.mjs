import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {blueSpanLocal,blueSpanSeat,BLUE_SPAN} from './thunderglass-basin-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1064,height:604},helm={width:415,height:301},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,bridge:s.blueFaultspan};});
 await p.goto(url+'?entry=thunderglass-blue-span&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let q=await get(),moved=0,covered=0,segment=0;
 assert(q.r==='Thunderglass Basin'&&q.bridge?.arches===2&&q.c===121&&q.bridge.footClearance>23);
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),key=async on=>on?p.keyboard.down('ArrowUp'):p.keyboard.up('ArrowUp');
 async function walkUntil(goal,aim){
  const steer=nativeSteering(p,{x:208,y:160,low:45,high:371});
  await steer.look(q.p,aim(q.p));await key(true);
  let t0=Date.now(),check=q;
  try{for(let t=Date.now()+420000;Date.now()<t;){
   const a=await get(),s=blueSpanLocal(a.p.x,a.p.z),last=blueSpanLocal(q.p.x,q.p.z);
   moved+=dist(q.p,a.p);q=a;
   assert(a.m==='walking'&&a.r==='Thunderglass Basin'&&a.c===121&&a.bridge?.arches===2&&!errors.length);
   if(s.u> -30&&s.u<30){
    assert(Math.abs(s.w)<3.55&&Math.abs(a.p.y-BLUE_SPAN.deck)<.09,JSON.stringify({s,a,errors}));
    covered++;if(last.u> -30&&last.u<30)segment+=Math.abs(s.u-last.u);
   }
   if(goal(a.p))return;
   if(Date.now()-t0>5000){if(dist(q.p,check.p)<.55){await key(false);await key(true);}check=q;t0=Date.now();}
   await steer.look(a.p,aim(a.p));await new Promise(r=>setTimeout(r,165));
  }}finally{await key(false);await steer.stop();}
  throw Error('Did not reach the expected bank: '+JSON.stringify(q.p));
 }
 await walkUntil(a=>blueSpanLocal(a.x,a.z).u>41,a=>blueSpanSeat(Math.min(48,blueSpanLocal(a.x,a.z).u+17)));
 assert(moved>118&&covered>13&&segment>48);
 const crossed=moved,flank=blueSpanSeat(45,28);
 await walkUntil(a=>dist(a,flank)<2.0,()=>flank);
 await p.setViewportSize(view);
 const aim=blueSpanSeat(-3),portrait=nativeSteering(p,{x:522,y:274,low:105,high:952}),pitch=Math.atan2(46-q.p.y,dist(aim,q.p));
 await portrait.look(q.p,aim,Math.round((q.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(jpg.length>19000&&!errors.length);
 await writeFile(out+'/Thunderglass-Faultspan-Crossing-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({approachAndCrossingMetres:crossed,measuredCentralDeckMetres:segment,nativeDeckReadings:covered,lookoutFootMetres:moved-crossed,bridge:q.bridge,cells:q.c,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
