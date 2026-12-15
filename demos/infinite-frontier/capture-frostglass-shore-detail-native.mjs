import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {coldwaterAt,coldwaterStep,COLDWATER_METRES,frostglassLocal,frostglassSeat} from './frostglass-inlet-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1168,height:664},helm={width:408,height:294},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,scene:s.coldwaterHeadlands,lockhouse:s.coldwaterLockhouse,arch:s.frostglassLanternArch,cedars:s.coldwaterCedars,shingle:s.coldwaterShingle,mirror:s.waterMirror,sky:s.frostSkyLayers,hero:s.streaming.frostglassHeroTiles};});
 await p.goto(url+'?entry=frostglass-cedar-bank&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.setViewportSize(helm);await p.bringToFront();
 let q=await get(),walk=0;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),steer=nativeSteering(p,{x:200,y:159,low:43,high:365});
 const route=a=>{const l=frostglassLocal(a.p.x,a.p.z);return coldwaterAt(l.s,l.v);};
 assert(q.r==='Frostglass Inlet'&&q.scene?.mainHeads===2&&q.scene.ribs===18&&q.lockhouse?.roofTiers===2&&q.arch?.opening&&q.arch.spanMetres===224&&q.cedars?.trees>=13&&q.hero===0&&q.shingle?.shale>1000&&q.c===121&&route(q));
 await p.keyboard.down('ArrowUp');
 try{for(let until=Date.now()+290000;Date.now()<until;){
  const a=await get(),path=route(a);walk+=dist(a.p,q.p);q=a;
  assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.c===121&&path?.d<13&&!errors.length,JSON.stringify({a,path,errors}));
  if(path.arc>COLDWATER_METRES-132)break;
  await steer.look(a.p,coldwaterStep(path.arc+12));await new Promise(r=>setTimeout(r,155));
 }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
 assert(walk>42&&route(q).arc>COLDWATER_METRES-132);
 console.log(JSON.stringify({walk,scene:q.scene}));
 await p.setViewportSize(view);
 const aim=frostglassSeat(486,105),portrait=nativeSteering(p,{x:570,y:315,low:100,high:1059});
 const pitch=Math.atan2(64-(q.p.y+1.7),dist(q.p,aim));await portrait.look(q.p,aim,Math.round((q.p.pitch-pitch)/.004));await portrait.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await p.waitForFunction(()=>{const a=window.frontierState().waterMirror;return a.active&&a.passes>0&&window.frontierState().streaming.frostglassHeroTiles>=6;},{},{timeout:150000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const current=await get(),mirror=current.mirror;assert(mirror.active&&mirror.passes>0&&current.sky>.93);
 const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.973).split(',')[1]),'base64');
 assert(jpg.length>21000&&!errors.length);
 await writeFile(out+'/Frostglass-Shore-Detail-Native.jpg',jpg);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,cells:q.c,headlands:q.scene,lockhouse:q.lockhouse,mirror,arch:q.arch,cedars:q.cedars,shingle:q.shingle,coastalSky:current.sky,authoredCliffTiles:current.hero,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
