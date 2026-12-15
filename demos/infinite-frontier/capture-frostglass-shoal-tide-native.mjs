import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {coldwaterAt,coldwaterStep,frostglassLocal,frostglassSeat} from './frostglass-inlet-field.mjs';
import {chartCourtBench,chartCourtEntry,chartCourtView} from './frostglass-chart-quay-court.mjs';
import {CHART_RELAY} from './frostglass-chart-relay.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:1190,height:676},helm={width:415,height:300},p=await b.newPage({viewport:view}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,c:s.liveChunks,threshold:s.coldwaterThreshold,hillside:s.coldwaterHillside,row:s.sailmakersRow,street:s.sailmakersStreet,tower:s.chartRelay,trees:s.quinceCourts,court:s.chartCourt,water:s.frostWaterWaves,mist:s.frostMarineLayer,arch:s.frostglassLanternArch,scrub:s.clifftopScrub,tide:s.frostTideReady,tideRows:s.frostTideRows,vol:s.frostSkyVolume,daylight:s.harborDaylight,setts:s.coldwaterThresholdSetts,hero:s.streaming.frostglassHeroTiles,mirror:s.waterMirror};});
 await p.goto(url+'?entry=frostglass-threshold&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const x=e.getBoundingClientRect();return[x.x+x.width*.5,x.y+x.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});await p.setViewportSize(helm);await p.bringToFront();
 let q=await get(),walk=0,routeSamples=0,coveredMetres=0;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),steer=nativeSteering(p,{x:205,y:160,low:41,high:371});
 const at=a=>{const c=frostglassLocal(a.p.x,a.p.z);return coldwaterAt(c.s,c.v);};
 assert(q.r==='Frostglass Inlet'&&q.m==='walking'&&q.threshold?.masses===3&&q.threshold?.identity?.proceduralSeal&&q.hillside?.roofMasses===7&&q.setts?.stones>400&&q.row?.shopfronts===3&&q.row?.recesses===7&&q.row?.windowLights===8&&q.row?.stoneware>10&&q.row?.canvasRolls>4&&q.row?.shopFlags===6&&q.street?.cobbles>1200&&q.street?.drains>=5&&q.tower?.litPanes===96&&q.tower?.groundSocketDepth>2&&q.trees?.trees===7&&q.trees?.leaves>10000&&q.court?.slabs>700&&q.court?.basinSegments===24&&q.c===121&&at(q).arc<136);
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
 await advance(295);
 console.log(JSON.stringify({walk,routeSamples,threshold:q.threshold}));
 async function toward(goal,tolerance=2.6){
  await p.keyboard.down('ArrowUp');
  try{for(let until=Date.now()+110000;Date.now()<until;){
   const a=await get();walk+=dist(a.p,q.p);q=a;
   assert(a.m==='walking'&&a.r==='Frostglass Inlet'&&a.c===121&&!errors.length,JSON.stringify({a,errors}));
   if(dist(a.p,goal)<tolerance)return;
   await steer.look(a.p,goal);await new Promise(r=>setTimeout(r,136));
  }}finally{await p.keyboard.up('ArrowUp');await steer.stop();}
  throw Error('Unable to reach chart terrace '+JSON.stringify(q));
 }
 await toward(chartCourtEntry);const entry=q.p;await toward(chartCourtBench,1.8);await toward(chartCourtView,1.9);
 const courtWalk=dist(entry,q.p);
 await photo('Frostglass-Shoal-Seam-From-Chart-Court',frostglassSeat(699,126),69);
 console.log(JSON.stringify({walk,court:q.court,courtWalk}));
 assert(courtWalk>7&&q.court?.distance<.80&&q.vol&&q.water&&q.mist&&q.daylight>.88&&walk>166&&routeSamples>=5&&coveredMetres>13&&!errors.length);
 const next=await get();assert(next.mirror.active&&next.mirror.passes>0&&next.arch?.opening&&next.arch?.obliqueStoneBeds&&next.scrub?.scrubTrees>=60&&next.scrub?.gulls===11&&next.tide&&next.tideRows===160);
 await writeFile(out+'/receipt.json',JSON.stringify({mirror:next.mirror,arch:next.arch,scrub:next.scrub,tideReady:next.tide,tideRows:next.tideRows,realWaveNormals:q.water,marineLayer:q.mist,nativeFootMetres:walk,actualCoveredThresholdSamples:routeSamples,actualCoveredMetres:coveredMetres,cells:q.c,threshold:q.threshold,hillside:q.hillside,row:q.row,street:q.street,tower:q.tower,trees:q.trees,court:q.court,courtWalk,coastalVolume:q.vol,daylight:q.daylight,setts:q.setts,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
