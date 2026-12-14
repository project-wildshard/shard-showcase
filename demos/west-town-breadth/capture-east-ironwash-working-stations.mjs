import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+432000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'East native review not ready');
  await new Promise(r=>setTimeout(r,400));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {
  signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,route:q.shardbreakEastRoadReveal,
  yards:q.eastForgeTerraceAwnings,stations:q.eastIronwashWorkstations};});
 assert(r.signed===1929&&!r.missing&&r.route.routeMeters===87.23&&r.route.sampledNativeFloorPositions===1330);
 assert(r.yards.fittedWorkingCourts.length===3&&r.yards.fittedWorkingCourts.every(q=>q.nativeFoundations===35&&q.nearestOriginalTrack>=7.25)&&r.yards.addedColliders===0);
 assert(r.stations.operatingSpaceTypes.length===3&&r.stations.visibleToolsAndMaterialProps===35&&r.stations.addedColliders===0);
 const shots=r.yards.fittedWorkingCourts.map(({label,x,z,ground},i)=>[label,Math.max(.06,(x+(i===2?3:-7)-7.78)/87.23),[x,ground+1.34,z]]);
 for(const [i,[name,progress,place]] of shots.entries())for(const on of [false,true]){
  const data=await p.evaluate(([q,on,a])=>{
   window.eastIronwashWorkstationReview(q,on,a);return document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1];
  },[progress,on,place]);
  assert(data.length>20000,name);
  await writeFile(out+'/'+(on?'after':'before')+'-court-'+i+'.jpg',Buffer.from(data,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...r,shots},null,2)+'\n');
}finally{await b.close();}
