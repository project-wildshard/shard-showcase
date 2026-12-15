import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {coldwaterAt,coldwaterStep,frostglassLocal,frostglassSeat} from './frostglass-inlet-field.mjs';
import {CHART_RELAY} from './frostglass-chart-relay.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1190,height:676},helm={width:415,height:300},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,threshold:s.coldwaterThreshold,hillside:s.coldwaterHillside,row:s.sailmakersRow,lights:s.sailmakersLights,street:s.sailmakersStreet,tower:s.chartRelay,trees:s.quinceCourts,vol:s.frostSkyVolume,daylight:s.harborDaylight,setts:s.coldwaterThresholdSetts,hero:s.streaming.frostglassHeroTiles,mirror:s.waterMirror};});
 await p.goto(url+'?entry=frostglass-threshold&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});await p.setViewportSize(helm);await p.bringToFront();
 let q=await get(),walk=0,routeSamples=0,coveredMetres=0;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),steer=nativeSteering(p,{x:205,y:160,low:41,high:371});
 const at=a=>{const c=frostglassLocal(a.p.x,a.p.z);return coldwaterAt(c.s,c.v);};
 assert(q.r==='Frostglass Inlet'&&q.m==='walking'&&q.threshold?.masses===3&&q.threshold?.identity?.proceduralSeal&&q.hillside?.roofMasses===7&&q.setts?.stones>400&&q.row?.shopfronts===3&&q.row?.recesses===7&&q.row?.windowLights===8&&q.row?.stoneware>10&&q.row?.canvasRolls>4&&q.row?.shopFlags===6&&q.street?.cobbles>1200&&q.street?.drains>=5&&q.tower?.litPanes===96&&q.tower?.groundSocketDepth>2&&q.trees?.trees===7&&q.trees?.leaves>10000&&q.c===121&&at(q).arc<136);
 const quality=async mode=>{
  await p.evaluate(v=>{const e=document.querySelector('#graphics-quality');e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));},mode);
  await p.waitForFunction(v=>window.frontierState().graphics.mode===v,mode,{timeout:125000});
 };
 async function advance(mark){
  await p.keyboard.down('ArrowUp');
  try{for(let until=Date.now()+340000;Date.now()<until;){
   const a=await get(),u=at(a),prev=at(q),step=dist(a.p,q.p);walk+=step;q=a;
   assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.c===121&&a.threshold?.coveredOpeningMetres>10&&u?.d<7.9&&!errors.length,JSON.stringify({a,u,errors}));
   if(u.arc>168&&u.arc<192){routeSamples++;if(prev?.arc>168&&prev.arc<192)coveredMetres+=step;}
   if(u.arc>=mark)return;
   await steer.look(q.p,coldwaterStep(u.arc+9.5));await new Promise(r=>setTimeout(r,142));
  }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
  throw Error('Timed out walking through the Coldwater threshold, '+JSON.stringify(q));
 }
 async function photo(name,aim,height){
  await p.setViewportSize(view);
  const optic=nativeSteering(p,{x:585,y:305,low:100,high:1075});
  await optic.look(q.p,aim,Math.round((q.p.pitch-Math.atan2(height-q.p.y-1.7,dist(q.p,aim)))/.004));await optic.stop();
  await quality('high');
  await p.waitForFunction(()=>window.frontierState().streaming.frostglassHeroTiles>=6,{}, {timeout:160000});
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.973).split(',')[1]),'base64');
  assert(jpg.length>30000&&!errors.length);
  await writeFile(out+'/'+name+'.jpg',jpg);

 }
 await advance(248);
 console.log(JSON.stringify({walk,routeSamples,threshold:q.threshold}));
 await photo('Frostglass-Sailmakers-Lit-Workshop',frostglassSeat(359,-751),39);
 console.log(JSON.stringify({walk,row:q.row}));
 assert(q.lights?.activeNearby===2&&q.lights?.sources===7&&q.vol&&q.daylight>.88&&walk>110&&routeSamples>=5&&coveredMetres>13&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,actualCoveredThresholdSamples:routeSamples,actualCoveredMetres:coveredMetres,cells:q.c,threshold:q.threshold,hillside:q.hillside,row:q.row,lighting:q.lights,street:q.street,tower:q.tower,trees:q.trees,coastalVolume:q.vol,daylight:q.daylight,setts:q.setts,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
