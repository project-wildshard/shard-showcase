import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {coldwaterAt,coldwaterStep,frostglassLocal,frostglassSeat} from './frostglass-inlet-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1080,height:614},helm={width:408,height:294},p=await b.newPage({viewport:helm}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const z=window.frontierState();return {p:z.player,r:z.region,m:z.travelMode,c:z.liveChunks,d:z.lowerHarbor,w:z.frostLook,wind:z.harborWindCloth,h:z.harborLoading};});
 await p.goto(url+'?entry=frostglass-lower-harbor&graphics=fast&frost-light=last-light',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 await p.locator('#walk').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let a=await get(),meters=0,last=0;const steer=nativeSteering(p,{x:201,y:152,low:40,high:365});
 const at=q=>{const c=frostglassLocal(q.x,q.z);return coldwaterAt(c.s,c.v);};
 assert(a.r==='Frostglass Inlet'&&a.w==='last-light'&&a.m==='walking'&&a.d?.houses===8&&a.d?.bayEnds===16&&a.wind?.banners===7&&a.wind?.clockDriven&&a.h?.stagingBays===6&&at(a.p).arc<331);
 await p.keyboard.down('ArrowUp');
 try{for(let until=Date.now()+360000;Date.now()<until;){
  const b=await get(),s=at(b.p);meters+=Math.hypot(b.p.x-a.p.x,b.p.z-a.p.z);a=b;
  assert(a.r==='Frostglass Inlet'&&a.m==='walking'&&a.c===121&&s?.d<5.5&&!errors.length,JSON.stringify({a,s,errors}));
  if(meters-last>19){console.log(JSON.stringify({meters,arc:s.arc,y:a.p.y}));last=meters;}
  if(s.arc>=407.2)break;
  await steer.look(a.p,coldwaterStep(s.arc+7.9));await new Promise(r=>setTimeout(r,138));
 }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
 assert(meters>82&&a.d?.slateFlags>=1000&&a.d?.workingBays===12&&a.d?.vergeSetts>450&&a.d?.chippedSetts>=1800&&a.d?.drainSetts>=550);
 await p.setViewportSize(view);
 const aim=coldwaterStep(374),optic=nativeSteering(p,{x:568,y:315,low:95,high:1059});
 const pitch=Math.atan2(26-(a.p.y+1.72),Math.hypot(aim.x-a.p.x,aim.z-a.p.z));
 await optic.look(a.p,aim,Math.round((a.p.pitch-pitch)/.004));await optic.stop();
 await p.evaluate(()=>{const a=document.querySelector('#graphics-quality');a.value='high';a.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.973).split(',')[1]),'base64');
 assert(jpg.length>32000&&!errors.length);
 await writeFile(out+'/Frostglass-Lower-Harbor-Woven-Guild-Signs.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:meters,cells:a.c,harbor:a.d,loading:a.h,cloth:a.wind,grade:a.w,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
