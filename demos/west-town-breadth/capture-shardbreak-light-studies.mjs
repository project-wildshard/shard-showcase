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
  yards:q.eastForgeTerraceAwnings,cliff:q.shardbreakIronwashCliff};});
 assert(r.signed===1929&&!r.missing&&r.route.routeMeters===87.23&&r.route.sampledNativeFloorPositions===1330);
 assert(r.yards.fittedWorkingCourts.length===3&&r.yards.fittedWorkingCourts.every(q=>q.nativeFoundations===35&&q.nearestOriginalTrack>=7.25)&&r.yards.addedColliders===0);
 assert(r.cliff.originalCliffVertices===26264&&r.cliff.originalCliffGeometryRetained&&r.cliff.addedDraws===0);
 const shots=[['below the aqueduct',.54,[115,25,-8]],['cliff and falls',.70,[108,24,12]],
  ['wide sculpted cliff',.84,[107,22,-13]],['toward closed pass',.95,null]];
 const treatments=['long-shadow','weather-break','copper-morning'];
 for(const [i,[name,progress,place]] of shots.entries())for(const setting of treatments){
  const data=await p.evaluate(([q,k,a])=>{
   window.shardbreakCliffLightStudy(q,k,a);return document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1];
  },[progress,setting,place]);
  assert(data.length>20000,name);
  await writeFile(out+'/'+setting+'-view-'+i+'.jpg',Buffer.from(data,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...r,shots},null,2)+'\n');
}finally{await b.close();}
