import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {needleClimbWorld} from './frostglass-needle-climb.mjs';
import {NEEDLE_CLIMB_METRES} from './frostglass-needle-climb-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1168,height:664},helm={width:408,height:294},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,region:s.region,mode:s.travelMode,cells:s.liveChunks,feat:s.needleClimb,landing:s.needleLanding,mirror:s.waterMirror,forest:s.hinterlandCedars};});
 await p.goto(url+'?entry=frostglass-needle-belvedere&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 const begin=await get(),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const steer=nativeSteering(p,{x:200,y:154,low:43,high:365});
 assert(begin.region==='Frostglass Inlet'&&begin.mode==='walking'&&begin.cells===121&&begin.feat?.route?.metres>=99&&begin.feat?.route?.metres<104);
 let q=begin,walk=0,last=0;
 await p.keyboard.down('ArrowUp');
 try{for(let until=Date.now()+360000;Date.now()<until;){
  const a=await get(),prog=a.feat?.route;walk+=dist(a.p,q.p);q=a;
  assert(a.region==='Frostglass Inlet'&&a.mode==='walking'&&a.cells===121&&prog?.distance<=4.1&&!errors.length,JSON.stringify({a,errors}));
  if(prog.metres>last+18){last=prog.metres;console.log(JSON.stringify({route:prog.metres,offset:prog.distance,walk,y:a.p.y}));}
  if(prog.metres>=NEEDLE_CLIMB_METRES-1.55)break;
  await steer.look(a.p,needleClimbWorld(prog.metres+6.4));await new Promise(r=>setTimeout(r,132));
 }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
 assert(walk>13&&q.p.y-begin.p.y>3&&q.feat?.roofedLookout&&q.feat?.balusters>=36&&q.feat?.plantLeaves===384&&q.forest?.trees>=83&&q.forest?.cutSlopeAware,JSON.stringify({q,walk}));
 await p.setViewportSize(view);
 const aim=frostglassSeat(435,-1050),camera=nativeSteering(p,{x:570,y:315,low:100,high:1059});
 const pitch=Math.atan2(33-(q.p.y+1.72),dist(q.p,aim));
 await camera.look(q.p,aim,Math.round((q.p.pitch-pitch)/.004));await camera.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:125000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.973).split(',')[1]),'base64');
 assert(jpg.length>26000&&!errors.length);
 await writeFile(out+'/Frostglass-Needle-Belvedere-Salt-Planters.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,measuredAscent:q.p.y-begin.p.y,cells:q.cells,lookout:q.feat,cedars:q.forest,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
